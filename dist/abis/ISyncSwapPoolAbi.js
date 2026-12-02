"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ISyncSwapPoolAbi = void 0;
exports.ISyncSwapPoolAbi = [
    {
        "type": "function",
        "name": "swap",
        "inputs": [
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "sender",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "callback",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "callbackData",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "tokenAmount",
                "type": "tuple",
                "internalType": "struct ISyncSwapPool.TokenAmount",
                "components": [
                    {
                        "name": "token",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "amount",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "stateMutability": "nonpayable"
    }
];
