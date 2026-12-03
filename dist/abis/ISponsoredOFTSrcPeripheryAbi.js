"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ISponsoredOFTSrcPeripheryAbi = void 0;
exports.ISponsoredOFTSrcPeripheryAbi = [
    {
        "type": "function",
        "name": "TOKEN",
        "inputs": [],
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
        "name": "deposit",
        "inputs": [
            {
                "name": "quote",
                "type": "tuple",
                "internalType": "struct ISponsoredOFTSrcPeriphery.Quote",
                "components": [
                    {
                        "name": "signedParams",
                        "type": "tuple",
                        "internalType": "struct ISponsoredOFTSrcPeriphery.SignedQuoteParams",
                        "components": [
                            {
                                "name": "srcEid",
                                "type": "uint32",
                                "internalType": "uint32"
                            },
                            {
                                "name": "dstEid",
                                "type": "uint32",
                                "internalType": "uint32"
                            },
                            {
                                "name": "destinationHandler",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "amountLD",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "nonce",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "deadline",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "maxBpsToSponsor",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "maxUserSlippageBps",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "finalRecipient",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "finalToken",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "destinationDex",
                                "type": "uint32",
                                "internalType": "uint32"
                            },
                            {
                                "name": "lzReceiveGasLimit",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "lzComposeGasLimit",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "maxOftFeeBps",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "accountCreationMode",
                                "type": "uint8",
                                "internalType": "uint8"
                            },
                            {
                                "name": "executionMode",
                                "type": "uint8",
                                "internalType": "uint8"
                            },
                            {
                                "name": "actionData",
                                "type": "bytes",
                                "internalType": "bytes"
                            }
                        ]
                    },
                    {
                        "name": "unsignedParams",
                        "type": "tuple",
                        "internalType": "struct ISponsoredOFTSrcPeriphery.UnsignedQuoteParams",
                        "components": [
                            {
                                "name": "refundRecipient",
                                "type": "address",
                                "internalType": "address"
                            }
                        ]
                    }
                ]
            },
            {
                "name": "signature",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    }
];
