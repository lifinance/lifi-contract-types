"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PeripheryRegistryFacetAbi = void 0;
exports.PeripheryRegistryFacetAbi = [
    {
        "type": "function",
        "name": "getPeripheryContract",
        "inputs": [
            {
                "name": "_name",
                "type": "string",
                "internalType": "string"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "registerPeripheryContract",
        "inputs": [
            {
                "name": "_name",
                "type": "string",
                "internalType": "string"
            },
            {
                "name": "_contractAddress",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "event",
        "name": "PeripheryContractRegistered",
        "inputs": [
            {
                "name": "name",
                "type": "string",
                "indexed": false,
                "internalType": "string"
            },
            {
                "name": "contractAddress",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "OnlyContractOwner",
        "inputs": []
    }
];
