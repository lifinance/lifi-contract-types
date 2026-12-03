"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IiZiSwapPoolAbi = void 0;
exports.IiZiSwapPoolAbi = [
    {
        "type": "function",
        "name": "swapX2Y",
        "inputs": [
            {
                "name": "recipient",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint128",
                "internalType": "uint128"
            },
            {
                "name": "lowPt",
                "type": "int24",
                "internalType": "int24"
            },
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "amountX",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "amountY",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "swapY2X",
        "inputs": [
            {
                "name": "recipient",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint128",
                "internalType": "uint128"
            },
            {
                "name": "highPt",
                "type": "int24",
                "internalType": "int24"
            },
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "amountX",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "amountY",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "tokenX",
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
