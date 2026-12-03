"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IAlgebraQuoterAbi = void 0;
exports.IAlgebraQuoterAbi = [
    {
        "type": "function",
        "name": "quoteExactInput",
        "inputs": [
            {
                "name": "path",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "amountIn",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "amountOut",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "fees",
                "type": "uint16[]",
                "internalType": "uint16[]"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "quoteExactInputSingle",
        "inputs": [
            {
                "name": "tokenIn",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenOut",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amountIn",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "limitSqrtPrice",
                "type": "uint160",
                "internalType": "uint160"
            }
        ],
        "outputs": [
            {
                "name": "amountOut",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "fee",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "quoteExactOutput",
        "inputs": [
            {
                "name": "path",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "amountOut",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "amountIn",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "fees",
                "type": "uint16[]",
                "internalType": "uint16[]"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "quoteExactOutputSingle",
        "inputs": [
            {
                "name": "tokenIn",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenOut",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amountOut",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "limitSqrtPrice",
                "type": "uint160",
                "internalType": "uint160"
            }
        ],
        "outputs": [
            {
                "name": "amountIn",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "fee",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "nonpayable"
    }
];
