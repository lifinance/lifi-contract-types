"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IGatewayRouterAbi = void 0;
exports.IGatewayRouterAbi = [
    {
        "type": "function",
        "name": "calculateL2TokenAddress",
        "inputs": [
            {
                "name": "_token",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getGateway",
        "inputs": [
            {
                "name": "_token",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "outboundTransfer",
        "inputs": [
            {
                "name": "_token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_maxGas",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_gasPriceBid",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_data",
                "type": "bytes",
                "internalType": "bytes"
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
    },
    {
        "type": "function",
        "name": "unsafeCreateRetryableTicket",
        "inputs": [
            {
                "name": "_destAddr",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_l2CallValue",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_maxSubmissionCost",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_excessFeeRefundAddress",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_callValueRefundAddress",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_maxGas",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_gasPriceBid",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "payable"
    }
];
