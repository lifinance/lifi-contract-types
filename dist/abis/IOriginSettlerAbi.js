"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IOriginSettlerAbi = void 0;
exports.IOriginSettlerAbi = [
    {
        "type": "function",
        "name": "open",
        "inputs": [
            {
                "name": "order",
                "type": "tuple",
                "internalType": "struct StandardOrder",
                "components": [
                    {
                        "name": "user",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "nonce",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "originChainId",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "expires",
                        "type": "uint32",
                        "internalType": "uint32"
                    },
                    {
                        "name": "fillDeadline",
                        "type": "uint32",
                        "internalType": "uint32"
                    },
                    {
                        "name": "inputOracle",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "inputs",
                        "type": "uint256[2][]",
                        "internalType": "uint256[2][]"
                    },
                    {
                        "name": "outputs",
                        "type": "tuple[]",
                        "internalType": "struct MandateOutput[]",
                        "components": [
                            {
                                "name": "oracle",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "settler",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "chainId",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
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
                                "name": "callbackData",
                                "type": "bytes",
                                "internalType": "bytes"
                            },
                            {
                                "name": "context",
                                "type": "bytes",
                                "internalType": "bytes"
                            }
                        ]
                    }
                ]
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "openFor",
        "inputs": [
            {
                "name": "order",
                "type": "tuple",
                "internalType": "struct StandardOrder",
                "components": [
                    {
                        "name": "user",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "nonce",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "originChainId",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "expires",
                        "type": "uint32",
                        "internalType": "uint32"
                    },
                    {
                        "name": "fillDeadline",
                        "type": "uint32",
                        "internalType": "uint32"
                    },
                    {
                        "name": "inputOracle",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "inputs",
                        "type": "uint256[2][]",
                        "internalType": "uint256[2][]"
                    },
                    {
                        "name": "outputs",
                        "type": "tuple[]",
                        "internalType": "struct MandateOutput[]",
                        "components": [
                            {
                                "name": "oracle",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "settler",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "chainId",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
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
                                "name": "callbackData",
                                "type": "bytes",
                                "internalType": "bytes"
                            },
                            {
                                "name": "context",
                                "type": "bytes",
                                "internalType": "bytes"
                            }
                        ]
                    }
                ]
            },
            {
                "name": "sponsor",
                "type": "address",
                "internalType": "address"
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
