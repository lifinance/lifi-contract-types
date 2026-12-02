"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IOnchainSwapV3Abi = void 0;
exports.IOnchainSwapV3Abi = [
    {
        "type": "function",
        "name": "fee",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "onswap",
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
                "name": "dex",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "dexgateway",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "calldata_",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    }
];
