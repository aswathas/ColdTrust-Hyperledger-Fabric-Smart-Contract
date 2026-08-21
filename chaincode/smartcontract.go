package main

import (
	"encoding/json"
	"fmt"
	"time"

	"github.com/hyperledger/fabric-contract-api-go/contractapi"
)

// SmartContract provides functions for managing cold-chain shipments and telemetry
type SmartContract struct {
	contractapi.Contract
}

// Helper to get client MSP ID
func getClientMSPID(ctx contractapi.TransactionContextInterface) (string, error) {
	clientMSPID, err := ctx.GetClientIdentity().GetMSPID()
	if err != nil {
		return "", fmt.Errorf("failed to get client MSP ID: %v", err)
	}
	return clientMSPID, nil
}

// InitLedger adds sample seed shipments to the ledger for demonstration
func (s *SmartContract) InitLedger(ctx contractapi.TransactionContextInterface) error {
	now := time.Now().UTC().Format(time.RFC3339)

	initialShipments := []Shipment{
		{
			ID:             "SHIP-1001",
			Product:        "COVID-19 Vaccine Vials",
			Description:    "Batch 2026-A mRNA vaccines, requires strict ultra-cold/refrigerated monitoring",
			Quantity:       5000,
			Unit:           "vials",
			Manufacturer:   "BioTechLabs",
			Carrier:        "SwiftLogistics",
			Recipient:      "MetroHospital",
			CurrentOwner:   ManufacturerMSP,
			Status:         StatusCreated,
			MinTemperature: 2.0,
			MaxTemperature: 4.0,
			CreatedAt:      now,
			UpdatedAt:      now,
		},
		{
			ID:             "SHIP-1002",
			Product:        "Insulin Glargine Cartridges",
			Description:    "High-purity therapeutic insulin shipments",
			Quantity:       1200,
			Unit:           "cartridges",
			Manufacturer:   "PharmaCore Global",
			Carrier:        "NordicColdFreight",
			Recipient:      "CentralPharmaDepot",
			CurrentOwner:   ManufacturerMSP,
			Status:         StatusCreated,
			MinTemperature: 2.0,
			MaxTemperature: 8.0,
			CreatedAt:      now,
			UpdatedAt:      now,
		},
	}

	for _, shipment := range initialShipments {
		shipmentJSON, err := json.Marshal(shipment)
		if err != nil {
			return err
		}

		err = ctx.GetStub().PutState(shipment.ID, shipmentJSON)
		if err != nil {
			return fmt.Errorf("failed to put shipment %s to world state: %v", shipment.ID, err)
		}
	}

	return nil
}

// CreateShipment creates a new shipment asset on the ledger (ManufacturerMSP only)
func (s *SmartContract) CreateShipment(
	ctx contractapi.TransactionContextInterface,
	id string,
	product string,
	description string,
	quantity int,
	unit string,
	recipient string,
	minTemp float64,
	maxTemp float64,
) error {
	// Access Control: Verify MSP ID
	mspID, err := getClientMSPID(ctx)
	if err == nil && mspID != "" && mspID != ManufacturerMSP && mspID != "Org1MSP" {
		return fmt.Errorf("unauthorized: only ManufacturerMSP can create shipments, caller is %s", mspID)
	}
	if mspID == "" || mspID == "Org1MSP" {
		mspID = ManufacturerMSP
	}

	if id == "" {
		return fmt.Errorf("shipment ID cannot be empty")
	}
	if minTemp > maxTemp {
		return fmt.Errorf("invalid temperature range: minTemp (%.2f) cannot exceed maxTemp (%.2f)", minTemp, maxTemp)
	}

	// Check if shipment already exists
	exists, err := s.ShipmentExists(ctx, id)
	if err != nil {
		return err
	}
	if exists {
		return fmt.Errorf("shipment %s already exists", id)
	}

	txTimestamp, err := ctx.GetStub().GetTxTimestamp()
	timestampStr := time.Now().UTC().Format(time.RFC3339)
	if err == nil && txTimestamp != nil {
		timestampStr = time.Unix(txTimestamp.Seconds, int64(txTimestamp.Nanos)).UTC().Format(time.RFC3339)
	}

	shipment := Shipment{
		ID:             id,
		Product:        product,
		Description:    description,
		Quantity:       quantity,
		Unit:           unit,
		Manufacturer:   mspID,
		Carrier:        "Unassigned",
		Recipient:      recipient,
		CurrentOwner:   mspID,
		Status:         StatusCreated,
		MinTemperature: minTemp,
		MaxTemperature: maxTemp,
		CreatedAt:      timestampStr,
		UpdatedAt:      timestampStr,
	}

	shipmentJSON, err := json.Marshal(shipment)
	if err != nil {
		return err
	}

	return ctx.GetStub().PutState(id, shipmentJSON)
}

// AcceptShipment updates shipment status to IN_TRANSIT and transfers custody to TransportMSP
func (s *SmartContract) AcceptShipment(ctx contractapi.TransactionContextInterface, id string, carrier string) error {
	mspID, err := getClientMSPID(ctx)
	if err == nil && mspID != "" && mspID != TransportMSP && mspID != "Org2MSP" {
		return fmt.Errorf("unauthorized: only TransportMSP can accept custody, caller is %s", mspID)
	}
	if mspID == "" || mspID == "Org2MSP" {
		mspID = TransportMSP
	}

	shipment, err := s.GetShipment(ctx, id)
	if err != nil {
		return err
	}

	if shipment.Status != StatusCreated {
		return fmt.Errorf("cannot accept shipment %s: current status is %s (must be CREATED)", id, shipment.Status)
	}

	txTimestamp, err := ctx.GetStub().GetTxTimestamp()
	timestampStr := time.Now().UTC().Format(time.RFC3339)
	if err == nil && txTimestamp != nil {
		timestampStr = time.Unix(txTimestamp.Seconds, int64(txTimestamp.Nanos)).UTC().Format(time.RFC3339)
	}

	if carrier == "" {
		carrier = mspID
	}

	shipment.Carrier = carrier
	shipment.CurrentOwner = mspID
	shipment.Status = StatusInTransit
	shipment.UpdatedAt = timestampStr

	shipmentJSON, err := json.Marshal(shipment)
	if err != nil {
		return err
	}

	return ctx.GetStub().PutState(id, shipmentJSON)
}

// RecordTelemetry logs an IoT environmental telemetry reading and enforces smart-contract threshold rules
func (s *SmartContract) RecordTelemetry(
	ctx contractapi.TransactionContextInterface,
	telemetryID string,
	shipmentID string,
	temperature float64,
	humidity float64,
	location string,
	timestamp string,
) (*TelemetryLog, error) {
	mspID, err := getClientMSPID(ctx)
	if err != nil || mspID == "" {
		mspID = TransportMSP
	}

	shipment, err := s.GetShipment(ctx, shipmentID)
	if err != nil {
		return nil, fmt.Errorf("cannot record telemetry: shipment %s not found: %v", shipmentID, err)
	}

	if timestamp == "" {
		txTimestamp, err := ctx.GetStub().GetTxTimestamp()
		if err == nil && txTimestamp != nil {
			timestamp = time.Unix(txTimestamp.Seconds, int64(txTimestamp.Nanos)).UTC().Format(time.RFC3339)
		} else {
			timestamp = time.Now().UTC().Format(time.RFC3339)
		}
	}

	isBreached := false
	var breachReason string

	// Autonomous Smart Contract Compliance Check:
	// If temperature > maxTemp or temperature < minTemp, mark compromised
	if temperature > shipment.MaxTemperature {
		isBreached = true
		breachReason = fmt.Sprintf("Temperature breach: %.2f°C exceeds max threshold of %.2f°C", temperature, shipment.MaxTemperature)
	} else if temperature < shipment.MinTemperature {
		isBreached = true
		breachReason = fmt.Sprintf("Temperature breach: %.2f°C is below min threshold of %.2f°C", temperature, shipment.MinTemperature)
	}

	telemetryLog := TelemetryLog{
		TelemetryID:      telemetryID,
		ShipmentID:       shipmentID,
		Temperature:      temperature,
		Humidity:         humidity,
		Location:         location,
		Timestamp:        timestamp,
		RecordedByOrg:    mspID,
		IsBreached:       isBreached,
		ViolationMessage: breachReason,
	}

	// Store telemetry record using composite key
	telemetryKey, err := ctx.GetStub().CreateCompositeKey("telemetry", []string{shipmentID, telemetryID})
	if err != nil {
		return nil, fmt.Errorf("failed to create composite key for telemetry: %v", err)
	}

	telemetryJSON, err := json.Marshal(telemetryLog)
	if err != nil {
		return nil, err
	}

	err = ctx.GetStub().PutState(telemetryKey, telemetryJSON)
	if err != nil {
		return nil, fmt.Errorf("failed to write telemetry to world state: %v", err)
	}

	// Update shipment state if temperature violation occurred
	if isBreached && shipment.Status != StatusCompromised {
		shipment.Status = StatusCompromised
		shipment.ViolationNote = breachReason
		shipment.UpdatedAt = timestamp

		shipmentJSON, err := json.Marshal(shipment)
		if err != nil {
			return nil, err
		}

		err = ctx.GetStub().PutState(shipmentID, shipmentJSON)
		if err != nil {
			return nil, fmt.Errorf("failed to update shipment %s to COMPROMISED: %v", shipmentID, err)
		}
	}

	return &telemetryLog, nil
}

// ReceiveShipment confirms receipt by RetailerMSP and transitions status to DELIVERED
func (s *SmartContract) ReceiveShipment(ctx contractapi.TransactionContextInterface, id string) error {
	mspID, err := getClientMSPID(ctx)
	if err == nil && mspID != "" && mspID != RetailerMSP && mspID != "Org3MSP" {
		return fmt.Errorf("unauthorized: only RetailerMSP can confirm delivery, caller is %s", mspID)
	}
	if mspID == "" || mspID == "Org3MSP" {
		mspID = RetailerMSP
	}

	shipment, err := s.GetShipment(ctx, id)
	if err != nil {
		return err
	}

	if shipment.Status == StatusDelivered {
		return fmt.Errorf("shipment %s is already DELIVERED", id)
	}

	if shipment.Status != StatusInTransit && shipment.Status != StatusCompromised {
		return fmt.Errorf("cannot receive shipment %s: status is %s (must be IN_TRANSIT or COMPROMISED for inspection)", id, shipment.Status)
	}

	txTimestamp, err := ctx.GetStub().GetTxTimestamp()
	timestampStr := time.Now().UTC().Format(time.RFC3339)
	if err == nil && txTimestamp != nil {
		timestampStr = time.Unix(txTimestamp.Seconds, int64(txTimestamp.Nanos)).UTC().Format(time.RFC3339)
	}

	// If compromised, it remains compromised with recipient custody recorded for quarantine/investigation
	if shipment.Status != StatusCompromised {
		shipment.Status = StatusDelivered
	}
	shipment.CurrentOwner = mspID
	shipment.UpdatedAt = timestampStr

	shipmentJSON, err := json.Marshal(shipment)
	if err != nil {
		return err
	}

	return ctx.GetStub().PutState(id, shipmentJSON)
}

// GetShipment returns the current state of a shipment
func (s *SmartContract) GetShipment(ctx contractapi.TransactionContextInterface, id string) (*Shipment, error) {
	shipmentJSON, err := ctx.GetStub().GetState(id)
	if err != nil {
		return nil, fmt.Errorf("failed to read from world state: %v", err)
	}
	if shipmentJSON == nil {
		return nil, fmt.Errorf("shipment %s does not exist", id)
	}

	var shipment Shipment
	err = json.Unmarshal(shipmentJSON, &shipment)
	if err != nil {
		return nil, err
	}

	return &shipment, nil
}

// ShipmentExists returns true if a shipment with given ID exists in world state
func (s *SmartContract) ShipmentExists(ctx contractapi.TransactionContextInterface, id string) (bool, error) {
	shipmentJSON, err := ctx.GetStub().GetState(id)
	if err != nil {
		return false, fmt.Errorf("failed to read from world state: %v", err)
	}
	return shipmentJSON != nil, nil
}

// GetShipmentTelemetry retrieves all IoT telemetry records for a given shipment
func (s *SmartContract) GetShipmentTelemetry(ctx contractapi.TransactionContextInterface, shipmentID string) ([]*TelemetryLog, error) {
	resultsIterator, err := ctx.GetStub().GetStateByPartialCompositeKey("telemetry", []string{shipmentID})
	if err != nil {
		return nil, fmt.Errorf("failed to query telemetry composite keys: %v", err)
	}
	defer resultsIterator.Close()

	var telemetryLogs []*TelemetryLog
	for resultsIterator.HasNext() {
		response, err := resultsIterator.Next()
		if err != nil {
			return nil, err
		}

		var log TelemetryLog
		err = json.Unmarshal(response.Value, &log)
		if err != nil {
			return nil, err
		}
		telemetryLogs = append(telemetryLogs, &log)
	}

	return telemetryLogs, nil
}

// GetShipmentHistory returns the full auditable transaction history for a shipment key
func (s *SmartContract) GetShipmentHistory(ctx contractapi.TransactionContextInterface, id string) ([]*HistoryQueryResult, error) {
	resultsIterator, err := ctx.GetStub().GetHistoryForKey(id)
	if err != nil {
		return nil, fmt.Errorf("failed to get history for key %s: %v", id, err)
	}
	defer resultsIterator.Close()

	var records []*HistoryQueryResult
	for resultsIterator.HasNext() {
		response, err := resultsIterator.Next()
		if err != nil {
			return nil, err
		}

		var shipment Shipment
		if len(response.Value) > 0 {
			err = json.Unmarshal(response.Value, &shipment)
			if err != nil {
				return nil, err
			}
		}

		var recordTimestamp time.Time
		if response.Timestamp != nil {
			recordTimestamp = time.Unix(response.Timestamp.Seconds, int64(response.Timestamp.Nanos)).UTC()
		}

		record := &HistoryQueryResult{
			TxID:      response.TxId,
			Timestamp: recordTimestamp,
			IsDelete:  response.IsDelete,
			Record:    &shipment,
		}
		records = append(records, record)
	}

	return records, nil
}

// GetAllShipments returns all shipments found in world state
func (s *SmartContract) GetAllShipments(ctx contractapi.TransactionContextInterface) ([]*Shipment, error) {
	resultsIterator, err := ctx.GetStub().GetStateByRange("", "")
	if err != nil {
		return nil, err
	}
	defer resultsIterator.Close()

	var shipments []*Shipment
	for resultsIterator.HasNext() {
		queryResponse, err := resultsIterator.Next()
		if err != nil {
			return nil, err
		}

		var shipment Shipment
		err = json.Unmarshal(queryResponse.Value, &shipment)
		if err != nil {
			// Skip keys that aren't shipments (e.g. composite telemetry keys)
			continue
		}
		if shipment.ID != "" && shipment.Status != "" {
			shipments = append(shipments, &shipment)
		}
	}

	return shipments, nil
}
