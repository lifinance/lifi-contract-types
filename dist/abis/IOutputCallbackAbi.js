"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IOutputCallbackAbi = void 0;
exports.IOutputCallbackAbi = [
    {
        "type": "function",
        "name": "outputFilled",
        "inputs": [
            {
                "name": "token",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "executionData",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    }
];
