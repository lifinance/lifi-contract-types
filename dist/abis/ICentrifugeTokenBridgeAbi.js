"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ICentrifugeTokenBridgeAbi = void 0;
exports.ICentrifugeTokenBridgeAbi = [
    {
        "type": "function",
        "name": "send",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "receiver",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "destinationChainId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "refundAddress",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "stateMutability": "payable"
    }
];
