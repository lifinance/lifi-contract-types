"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ICircleBridgeProxyAbi = void 0;
exports.ICircleBridgeProxyAbi = [
    {
        "type": "function",
        "name": "depositForBurn",
        "inputs": [
            {
                "name": "_amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_dstChid",
                "type": "uint64",
                "internalType": "uint64"
            },
            {
                "name": "_mintRecipient",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "_burnToken",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_maxFee",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_minFinalityThreshold",
                "type": "uint32",
                "internalType": "uint32"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    }
];
