"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IThorSwapAbi = void 0;
exports.IThorSwapAbi = [
    {
        "type": "function",
        "name": "depositWithExpiry",
        "inputs": [
            {
                "name": "vault",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "asset",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "memo",
                "type": "string",
                "internalType": "string"
            },
            {
                "name": "expiration",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    }
];
