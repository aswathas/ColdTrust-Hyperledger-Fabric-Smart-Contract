package main

import "time"

// ShipmentStatus defines the lifecycle states of a cold-chain shipment.
type ShipmentStatus string

const (
	StatusCreated     ShipmentStatus = "CREATED"
	StatusInTransit   ShipmentStatus = "IN_TRANSIT"
	StatusDelivered   ShipmentStatus = "DELIVERED"
	StatusCompromised ShipmentStatus = "COMPROMISED"
)

// Allowed MSP IDs for Consortium Governance
const (
	ManufacturerMSP = "ManufacturerMSP"
	TransportMSP    = "TransportMSP"
	RetailerMSP     = "RetailerMSP"
	RegulatorMSP    = "RegulatorMSP"
)

// Shipment represents a cold-chain asset managed on the distributed ledger.
type Shipment struct {
	ID             string         `json:"id"`
	Product        string         `json:"product"`
	Description    string         `json:"description"`
	Quantity       int            `json:"quantity"`
	Unit           string         `json:"unit"`
	Manufacturer   string         `json:"manufacturer"`
	Carrier        string         `json:"carrier"`
	Recipient      string         `json:"recipient"`
	CurrentOwner   string         `json:"currentOwner"` // MSP ID holding physical/custodial custody
	Status         ShipmentStatus `json:"status"`
	MinTemperature float64        `json:"minTemperature"` // Minimum allowed Celsius
	MaxTemperature float64        `json:"maxTemperature"` // Maximum allowed Celsius
	CreatedAt      string         `json:"createdAt"`
	UpdatedAt      string         `json:"updatedAt"`
	ViolationNote  string         `json:"violationNote,omitempty"`
}

// TelemetryLog represents an environmental IoT telemetry reading submitted through the platform.
type TelemetryLog struct {
	TelemetryID      string  `json:"telemetryId"`
	ShipmentID       string  `json:"shipmentId"`
	Temperature      float64 `json:"temperature"` // in Celsius
	Humidity         float64 `json:"humidity"`    // relative humidity percentage
	Location         string  `json:"location"`    // GPS coordinates or transit hub description
	Timestamp        string  `json:"timestamp"`
	RecordedByOrg    string  `json:"recordedByOrg"` // MSP ID of the entity logging telemetry
	IsBreached       bool    `json:"isBreached"`
	ViolationMessage string  `json:"violationMessage,omitempty"`
}

// HistoryQueryResult structure used for returning query results, expanded to include timestamp and transaction ID
type HistoryQueryResult struct {
	TxID      string    `json:"txId"`
	Timestamp time.Time `json:"timestamp"`
	IsDelete  bool      `json:"isDelete"`
	Record    *Shipment `json:"record"`
}
