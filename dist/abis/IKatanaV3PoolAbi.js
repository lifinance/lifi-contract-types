"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IKatanaV3PoolAbi = void 0;
exports.IKatanaV3PoolAbi = [
    {
        "type": "function",
        "name": "fee",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint24",
                "internalType": "uint24"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "governance",
        "inputs": [],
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
        "name": "swap",
        "inputs": [
            {
                "name": "recipient",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "zeroForOne",
                "type": "bool",
                "internalType": "bool"
            },
            {
                "name": "amountSpecified",
                "type": "int256",
                "internalType": "int256"
            },
            {
                "name": "sqrtPriceLimitX96",
                "type": "uint160",
                "internalType": "uint160"
            },
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "amount0",
                "type": "int256",
                "internalType": "int256"
            },
            {
                "name": "amount1",
                "type": "int256",
                "internalType": "int256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "token0",
        "inputs": [],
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
        "name": "token1",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    }
];
