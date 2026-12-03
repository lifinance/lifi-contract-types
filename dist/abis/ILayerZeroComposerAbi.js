"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ILayerZeroComposerAbi = void 0;
exports.ILayerZeroComposerAbi = [
    {
        "type": "function",
        "name": "lzCompose",
        "inputs": [
            {
                "name": "_from",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_guid",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "_message",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "_executor",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_extraData",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    }
];
