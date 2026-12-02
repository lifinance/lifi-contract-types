"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IOmniBridgeAbi = void 0;
exports.IOmniBridgeAbi = [
    {
        "type": "function",
        "name": "relayTokens",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "receiver",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "wrapAndRelayTokens",
        "inputs": [
            {
                "name": "receiver",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    }
];
