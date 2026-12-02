"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ISupersetHubPoolManagerAbi = void 0;
exports.ISupersetHubPoolManagerAbi = [
    {
        "type": "function",
        "name": "exactInput",
        "inputs": [
            {
                "name": "_params",
                "type": "tuple",
                "internalType": "struct ISupersetHubPoolManager.ExactInputParams",
                "components": [
                    {
                        "name": "path",
                        "type": "bytes",
                        "internalType": "bytes"
                    },
                    {
                        "name": "recipient",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "deadline",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "amountIn",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "amountOutMinimum",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "amountOut",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "multiHopSwapWithOutputChain",
        "inputs": [
            {
                "name": "_path",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "_amountIn",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_amountOutMin",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_recipient",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_fallbackEoA",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_deadline",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_toEid",
                "type": "uint32",
                "internalType": "uint32"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    }
];
