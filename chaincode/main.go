package main

import (
	"log"

	"github.com/hyperledger/fabric-contract-api-go/contractapi"
)

func main() {
	smartContract := new(SmartContract)

	cc, err := contractapi.NewChaincode(smartContract)
	if err != nil {
		log.Panicf("Error creating ColdTrust chaincode: %v", err)
	}

	if err := cc.Start(); err != nil {
		log.Panicf("Error starting ColdTrust chaincode: %v", err)
	}
}
