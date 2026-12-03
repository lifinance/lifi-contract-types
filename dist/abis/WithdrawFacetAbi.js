"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WithdrawFacetAbi = void 0;
exports.WithdrawFacetAbi = [
    {
        "type": "function",
        "name": "executeCallAndWithdraw",
        "inputs": [
            {
                "name": "_callTo",
                "type": "address",
                "internalType": "address payable"
            },
            {
                "name": "_callData",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "_assetAddress",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_amount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "withdraw",
        "inputs": [
            {
                "name": "_assetAddress",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_amount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "event",
        "name": "LogWithdraw",
        "inputs": [
            {
                "name": "_assetAddress",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "_to",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "InvalidReceiver",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotAContract",
        "inputs": []
    },
    {
        "type": "error",
        "name": "UnAuthorized",
        "inputs": []
    },
    {
        "type": "error",
        "name": "WithdrawFailed",
        "inputs": []
    }
];
