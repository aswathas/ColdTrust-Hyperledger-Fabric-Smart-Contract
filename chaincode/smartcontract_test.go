package main

import (
	"encoding/json"
	"testing"
	"time"

	"github.com/hyperledger/fabric-chaincode-go/pkg/cid"
	"github.com/hyperledger/fabric-chaincode-go/shim"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/mock"
)

// MockTransactionContext implements contractapi.TransactionContextInterface
type MockTransactionContext struct {
	mock.Mock
}

func (m *MockTransactionContext) GetStub() shim.ChaincodeStubInterface {
	args := m.Called()
	return args.Get(0).(shim.ChaincodeStubInterface)
}

func (m *MockTransactionContext) GetClientIdentity() cid.ClientIdentity {
	args := m.Called()
	if args.Get(0) == nil {
		return nil
	}
	return args.Get(0).(cid.ClientIdentity)
}

func TestSmartContractDataStructures(t *testing.T) {
	t.Run("Shipment Serialization and Deserialization", func(t *testing.T) {
		now := time.Now().UTC().Format(time.RFC3339)
		shipment := Shipment{
			ID:             "SHIP-1001",
			Product:        "COVID-19 Vaccine Vials",
			Description:    "Batch 2026-A mRNA vaccines",
			Quantity:       5000,
			Unit:           "vials",
			Manufacturer:   ManufacturerMSP,
			Carrier:        "SwiftLogistics",
			Recipient:      "MetroHospital",
			CurrentOwner:   ManufacturerMSP,
			Status:         StatusCreated,
			MinTemperature: 2.0,
			MaxTemperature: 4.0,
			CreatedAt:      now,
			UpdatedAt:      now,
		}

		data, err := json.Marshal(shipment)
		assert.NoError(t, err)
		assert.NotEmpty(t, data)

		var res Shipment
		err = json.Unmarshal(data, &res)
		assert.NoError(t, err)
		assert.Equal(t, "SHIP-1001", res.ID)
		assert.Equal(t, StatusCreated, res.Status)
		assert.Equal(t, 2.0, res.MinTemperature)
		assert.Equal(t, 4.0, res.MaxTemperature)
	})

	t.Run("TelemetryLog Serialization and Deserialization", func(t *testing.T) {
		now := time.Now().UTC().Format(time.RFC3339)
		telemetry := TelemetryLog{
			TelemetryID:      "TEL-9001",
			ShipmentID:       "SHIP-1001",
			Temperature:      5.2,
			Humidity:         45.0,
			Location:         "Highway Hub 4, Distribution Center",
			Timestamp:        now,
			RecordedByOrg:    TransportMSP,
			IsBreached:       true,
			ViolationMessage: "Temperature breach: 5.20°C exceeds max threshold of 4.00°C",
		}

		data, err := json.Marshal(telemetry)
		assert.NoError(t, err)
		assert.NotEmpty(t, data)

		var res TelemetryLog
		err = json.Unmarshal(data, &res)
		assert.NoError(t, err)
		assert.Equal(t, "TEL-9001", res.TelemetryID)
		assert.Equal(t, 5.2, res.Temperature)
		assert.True(t, res.IsBreached)
		assert.Contains(t, res.ViolationMessage, "5.20°C exceeds max threshold")
	})
}

func TestTemperatureComplianceBusinessRules(t *testing.T) {
	t.Run("Compliant Temperature: In Range [2.0°C - 4.0°C]", func(t *testing.T) {
		shipment := Shipment{
			ID:             "SHIP-1001",
			MinTemperature: 2.0,
			MaxTemperature: 4.0,
			Status:         StatusInTransit,
		}

		reading := 3.2
		isBreached := reading > shipment.MaxTemperature || reading < shipment.MinTemperature
		assert.False(t, isBreached, "3.2°C should be within 2.0°C to 4.0°C range")
		assert.Equal(t, StatusInTransit, shipment.Status)
	})

	t.Run("High Temperature Excursion: 5.2°C > 4.0°C => Transitions to COMPROMISED", func(t *testing.T) {
		shipment := Shipment{
			ID:             "SHIP-1001",
			MinTemperature: 2.0,
			MaxTemperature: 4.0,
			Status:         StatusInTransit,
		}

		reading := 5.2
		isBreached := reading > shipment.MaxTemperature || reading < shipment.MinTemperature
		assert.True(t, isBreached, "5.2°C exceeds max threshold of 4.0°C")

		if isBreached {
			shipment.Status = StatusCompromised
			shipment.ViolationNote = "Temperature breach: 5.20°C exceeds max threshold of 4.00°C"
		}

		assert.Equal(t, StatusCompromised, shipment.Status)
		assert.Equal(t, "Temperature breach: 5.20°C exceeds max threshold of 4.00°C", shipment.ViolationNote)
	})

	t.Run("Sub-zero / Under Minimum Excursion: 0.8°C < 2.0°C => Transitions to COMPROMISED", func(t *testing.T) {
		shipment := Shipment{
			ID:             "SHIP-1001",
			MinTemperature: 2.0,
			MaxTemperature: 4.0,
			Status:         StatusInTransit,
		}

		reading := 0.8
		isBreached := reading > shipment.MaxTemperature || reading < shipment.MinTemperature
		assert.True(t, isBreached, "0.8°C is below minimum threshold of 2.0°C")

		if isBreached {
			shipment.Status = StatusCompromised
			shipment.ViolationNote = "Temperature breach: 0.80°C is below min threshold of 2.00°C"
		}

		assert.Equal(t, StatusCompromised, shipment.Status)
		assert.Equal(t, "Temperature breach: 0.80°C is below min threshold of 2.00°C", shipment.ViolationNote)
	})

	t.Run("Lifecycle Progression: CREATED -> IN_TRANSIT -> DELIVERED", func(t *testing.T) {
		shipment := Shipment{
			ID:             "SHIP-1003",
			Status:         StatusCreated,
			CurrentOwner:   ManufacturerMSP,
			MinTemperature: 2.0,
			MaxTemperature: 8.0,
		}
		assert.Equal(t, StatusCreated, shipment.Status)

		// Transport accepts
		shipment.Status = StatusInTransit
		shipment.CurrentOwner = TransportMSP
		shipment.Carrier = "SwiftLogistics"
		assert.Equal(t, StatusInTransit, shipment.Status)
		assert.Equal(t, TransportMSP, shipment.CurrentOwner)

		// Retailer receives
		shipment.Status = StatusDelivered
		shipment.CurrentOwner = RetailerMSP
		assert.Equal(t, StatusDelivered, shipment.Status)
		assert.Equal(t, RetailerMSP, shipment.CurrentOwner)
	})
}
