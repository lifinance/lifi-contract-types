"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IVelodromeV2PoolCalleeAbi = void 0;
exports.IVelodromeV2PoolCalleeAbi = [
    {
        "type": "function",
        "name": "hook",
        "inputs": [
            {
                "name": "sender",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount0",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "amount1",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    }
];
