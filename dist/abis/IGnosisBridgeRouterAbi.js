"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IGnosisBridgeRouterAbi = void 0;
exports.IGnosisBridgeRouterAbi = [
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
        "stateMutability": "payable"
    }
];
