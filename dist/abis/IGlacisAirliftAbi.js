"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IGlacisAirliftAbi = void 0;
exports.IGlacisAirliftAbi = [
    {
        "type": "function",
        "name": "quoteSend",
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
                "name": "receiver",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "destinationChainId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "refundAddress",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "msgValue",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "tuple",
                "internalType": "struct QuoteSendInfo",
                "components": [
                    {
                        "name": "gmpFee",
                        "type": "tuple",
                        "internalType": "struct Fee",
                        "components": [
                            {
                                "name": "nativeFee",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "tokenFee",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "amountSent",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "valueSent",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "airliftFeeInfo",
                        "type": "tuple",
                        "internalType": "struct AirliftFeeInfo",
                        "components": [
                            {
                                "name": "airliftFee",
                                "type": "tuple",
                                "internalType": "struct Fee",
                                "components": [
                                    {
                                        "name": "nativeFee",
                                        "type": "uint256",
                                        "internalType": "uint256"
                                    },
                                    {
                                        "name": "tokenFee",
                                        "type": "uint256",
                                        "internalType": "uint256"
                                    }
                                ]
                            },
                            {
                                "name": "correctedAmount",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "correctedValue",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    }
                ]
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "quoteSend",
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
                "name": "receiver",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "destinationChainId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "refundAddress",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "msgValue",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "outputToken",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "tuple",
                "internalType": "struct QuoteSendInfo",
                "components": [
                    {
                        "name": "gmpFee",
                        "type": "tuple",
                        "internalType": "struct Fee",
                        "components": [
                            {
                                "name": "nativeFee",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "tokenFee",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "amountSent",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "valueSent",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "airliftFeeInfo",
                        "type": "tuple",
                        "internalType": "struct AirliftFeeInfo",
                        "components": [
                            {
                                "name": "airliftFee",
                                "type": "tuple",
                                "internalType": "struct Fee",
                                "components": [
                                    {
                                        "name": "nativeFee",
                                        "type": "uint256",
                                        "internalType": "uint256"
                                    },
                                    {
                                        "name": "tokenFee",
                                        "type": "uint256",
                                        "internalType": "uint256"
                                    }
                                ]
                            },
                            {
                                "name": "correctedAmount",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "correctedValue",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    }
                ]
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "send",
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
                "name": "receiver",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "destinationChainId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "refundAddress",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "outputToken",
                "type": "bytes32",
                "internalType": "bytes32"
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
    }
];
