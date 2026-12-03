"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IFraxHopV2Abi = void 0;
exports.IFraxHopV2Abi = [
    {
        "type": "function",
        "name": "approvedOft",
        "inputs": [
            {
                "name": "oft",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "approved",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "quote",
        "inputs": [
            {
                "name": "oft",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "dstEid",
                "type": "uint32",
                "internalType": "uint32"
            },
            {
                "name": "recipient",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "dstGas",
                "type": "uint128",
                "internalType": "uint128"
            },
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "fee",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "quoteStatic",
        "inputs": [
            {
                "name": "oft",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "dstEid",
                "type": "uint32",
                "internalType": "uint32"
            },
            {
                "name": "recipient",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "dstGas",
                "type": "uint128",
                "internalType": "uint128"
            },
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "userToken",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "fee",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "removeDust",
        "inputs": [
            {
                "name": "oft",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amountLD",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "flooredAmountLD",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "sendOFT",
        "inputs": [
            {
                "name": "oft",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "dstEid",
                "type": "uint32",
                "internalType": "uint32"
            },
            {
                "name": "recipient",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "amountLD",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "dstGas",
                "type": "uint128",
                "internalType": "uint128"
            },
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    }
];
