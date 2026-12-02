"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ISpokePoolPeripheryAbi = void 0;
exports.ISpokePoolPeripheryAbi = [
    {
        "type": "function",
        "name": "swapAndBridge",
        "inputs": [
            {
                "name": "swapAndDepositData",
                "type": "tuple",
                "internalType": "struct ISpokePoolPeriphery.SwapAndDepositData",
                "components": [
                    {
                        "name": "submissionFees",
                        "type": "tuple",
                        "internalType": "struct ISpokePoolPeriphery.Fees",
                        "components": [
                            {
                                "name": "amount",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "recipient",
                                "type": "address",
                                "internalType": "address"
                            }
                        ]
                    },
                    {
                        "name": "depositData",
                        "type": "tuple",
                        "internalType": "struct ISpokePoolPeriphery.BaseDepositData",
                        "components": [
                            {
                                "name": "inputToken",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "outputToken",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "outputAmount",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "depositor",
                                "type": "address",
                                "internalType": "address"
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
                                "name": "exclusiveRelayer",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "quoteTimestamp",
                                "type": "uint32",
                                "internalType": "uint32"
                            },
                            {
                                "name": "fillDeadline",
                                "type": "uint32",
                                "internalType": "uint32"
                            },
                            {
                                "name": "exclusivityParameter",
                                "type": "uint32",
                                "internalType": "uint32"
                            },
                            {
                                "name": "message",
                                "type": "bytes",
                                "internalType": "bytes"
                            }
                        ]
                    },
                    {
                        "name": "swapToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "exchange",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "transferType",
                        "type": "uint8",
                        "internalType": "enum ISpokePoolPeriphery.TransferType"
                    },
                    {
                        "name": "swapTokenAmount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "minExpectedInputTokenAmount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "routerCalldata",
                        "type": "bytes",
                        "internalType": "bytes"
                    },
                    {
                        "name": "enableProportionalAdjustment",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "spokePool",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "nonce",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    }
];
