"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttestedBridgeFacetAbi = void 0;
exports.AttestedBridgeFacetAbi = [
    {
        "type": "function",
        "name": "isAttestableSelector",
        "inputs": [
            {
                "name": "_selector",
                "type": "bytes4",
                "internalType": "bytes4"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "setAttestableSelector",
        "inputs": [
            {
                "name": "_selector",
                "type": "bytes4",
                "internalType": "bytes4"
            },
            {
                "name": "_enabled",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "startBridgeAttested",
        "inputs": [
            {
                "name": "_facetCalldata",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "_attesterData",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    },
    {
        "type": "event",
        "name": "AttestableSelectorSet",
        "inputs": [
            {
                "name": "selector",
                "type": "bytes4",
                "indexed": true,
                "internalType": "bytes4"
            },
            {
                "name": "enabled",
                "type": "bool",
                "indexed": false,
                "internalType": "bool"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "AttesterNotRegistered",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FunctionDoesNotExist",
        "inputs": []
    },
    {
        "type": "error",
        "name": "GatewaySelectorNotAttestable",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidCallData",
        "inputs": []
    },
    {
        "type": "error",
        "name": "OnlyContractOwner",
        "inputs": []
    },
    {
        "type": "error",
        "name": "SelectorNotAttestable",
        "inputs": []
    }
];
