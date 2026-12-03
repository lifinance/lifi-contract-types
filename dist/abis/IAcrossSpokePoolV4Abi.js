"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IAcrossSpokePoolV4Abi = void 0;
exports.IAcrossSpokePoolV4Abi = [
    {
        "type": "function",
        "name": "deposit",
        "inputs": [
            {
                "name": "depositor",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "recipient",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "inputToken",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "outputToken",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "inputAmount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "outputAmount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "destinationChainId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "exclusiveRelayer",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "quoteTimestamp",
                "type": "uint32",
                "internalType": "uint32"
            },
            {
                "name": "fillDeadline",
                "type": "uint32",
                "internalType": "uint32"
            },
            {
                "name": "exclusivityParameter",
                "type": "uint32",
                "internalType": "uint32"
            },
            {
                "name": "message",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    }
];
