"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IL1StandardBridgeAbi = void 0;
exports.IL1StandardBridgeAbi = [
    {
        "type": "function",
        "name": "depositERC20To",
        "inputs": [
            {
                "name": "_l1Token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_l2Token",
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
            },
            {
                "name": "_l2Gas",
                "type": "uint32",
                "internalType": "uint32"
            },
            {
                "name": "_data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "depositETHTo",
        "inputs": [
            {
                "name": "_to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_l2Gas",
                "type": "uint32",
                "internalType": "uint32"
            },
            {
                "name": "_data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "depositTo",
        "inputs": [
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
    }
];
