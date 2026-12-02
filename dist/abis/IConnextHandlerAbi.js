"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IConnextHandlerAbi = void 0;
exports.IConnextHandlerAbi = [
    {
        "type": "function",
        "name": "xcall",
        "inputs": [
            {
                "name": "destination",
                "type": "uint32",
                "internalType": "uint32"
            },
            {
                "name": "recipient",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenAddress",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "delegate",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "slippage",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "callData",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "xcall",
        "inputs": [
            {
                "name": "destination",
                "type": "uint32",
                "internalType": "uint32"
            },
            {
                "name": "recipient",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenAddress",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "delegate",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "slippage",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "callData",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "_relayerFee",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "stateMutability": "nonpayable"
    }
];
