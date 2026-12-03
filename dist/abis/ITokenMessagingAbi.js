"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ITokenMessagingAbi = void 0;
exports.ITokenMessagingAbi = [
    {
        "type": "function",
        "name": "assetIds",
        "inputs": [
            {
                "name": "tokenAddress",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "stargateImpls",
        "inputs": [
            {
                "name": "assetId",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "nonpayable"
    }
];
