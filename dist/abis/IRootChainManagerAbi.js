"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IRootChainManagerAbi = void 0;
exports.IRootChainManagerAbi = [
    {
        "type": "function",
        "name": "depositEtherFor",
        "inputs": [
            {
                "name": "user",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "depositFor",
        "inputs": [
            {
                "name": "user",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "rootToken",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "depositData",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "tokenToType",
        "inputs": [
            {
                "name": "rootToken",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "tokenType",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "typeToPredicate",
        "inputs": [
            {
                "name": "tokenType",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "outputs": [
            {
                "name": "predicate",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    }
];
