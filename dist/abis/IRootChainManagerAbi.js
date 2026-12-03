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
        "name": "rootToChildToken",
        "inputs": [
            {
                "name": "rootToken",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "childToken",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    }
];
