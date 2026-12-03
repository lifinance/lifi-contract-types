"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IM0OrderBookAbi = void 0;
exports.IM0OrderBookAbi = [
    {
        "type": "function",
        "name": "isDestinationSupported",
        "inputs": [
            {
                "name": "destChainId",
                "type": "uint32",
                "internalType": "uint32"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "openOrder",
        "inputs": [
            {
                "name": "orderParams",
                "type": "tuple",
                "internalType": "struct IM0OrderBook.OrderParams",
                "components": [
                    {
                        "name": "destChainId",
                        "type": "uint32",
                        "internalType": "uint32"
                    },
                    {
                        "name": "fillDeadline",
                        "type": "uint32",
                        "internalType": "uint32"
                    },
                    {
                        "name": "tokenIn",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "tokenOut",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "amountIn",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "amountOut",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "recipient",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "solver",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "sender",
                        "type": "address",
                        "internalType": "address"
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "orderId",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "stateMutability": "nonpayable"
    }
];
