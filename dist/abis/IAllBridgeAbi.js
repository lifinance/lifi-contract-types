"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IAllBridgeAbi = void 0;
exports.IAllBridgeAbi = [
    {
        "type": "function",
        "name": "getBridgingCostInTokens",
        "inputs": [
            {
                "name": "destinationChainId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "messenger",
                "type": "uint8",
                "internalType": "enum IAllBridge.MessengerProtocol"
            },
            {
                "name": "tokenAddress",
                "type": "address",
                "internalType": "address"
            }
        ],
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
        "name": "getMessageCost",
        "inputs": [
            {
                "name": "chainId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "protocol",
                "type": "uint8",
                "internalType": "enum IAllBridge.MessengerProtocol"
            }
        ],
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
        "name": "getTransactionCost",
        "inputs": [
            {
                "name": "chainId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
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
        "name": "pools",
        "inputs": [
            {
                "name": "addr",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "swapAndBridge",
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
                "name": "recipient",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "destinationChainId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "receiveToken",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "nonce",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "messenger",
                "type": "uint8",
                "internalType": "enum IAllBridge.MessengerProtocol"
            },
            {
                "name": "feeTokenAmount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    }
];
