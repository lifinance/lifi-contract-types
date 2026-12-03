"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CalldataVerificationFacetAbi = void 0;
exports.CalldataVerificationFacetAbi = [
    {
        "type": "function",
        "name": "extractBridgeData",
        "inputs": [
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "bridgeData",
                "type": "tuple",
                "internalType": "struct ILiFi.BridgeData",
                "components": [
                    {
                        "name": "transactionId",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "bridge",
                        "type": "string",
                        "internalType": "string"
                    },
                    {
                        "name": "integrator",
                        "type": "string",
                        "internalType": "string"
                    },
                    {
                        "name": "referrer",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "sendingAssetId",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "receiver",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "minAmount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "destinationChainId",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "hasSourceSwaps",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "hasDestinationCall",
                        "type": "bool",
                        "internalType": "bool"
                    }
                ]
            }
        ],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "extractData",
        "inputs": [
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "bridgeData",
                "type": "tuple",
                "internalType": "struct ILiFi.BridgeData",
                "components": [
                    {
                        "name": "transactionId",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "bridge",
                        "type": "string",
                        "internalType": "string"
                    },
                    {
                        "name": "integrator",
                        "type": "string",
                        "internalType": "string"
                    },
                    {
                        "name": "referrer",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "sendingAssetId",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "receiver",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "minAmount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "destinationChainId",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "hasSourceSwaps",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "hasDestinationCall",
                        "type": "bool",
                        "internalType": "bool"
                    }
                ]
            },
            {
                "name": "swapData",
                "type": "tuple[]",
                "internalType": "struct LibSwap.SwapData[]",
                "components": [
                    {
                        "name": "callTo",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "approveTo",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "sendingAssetId",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "receivingAssetId",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "fromAmount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "callData",
                        "type": "bytes",
                        "internalType": "bytes"
                    },
                    {
                        "name": "requiresDeposit",
                        "type": "bool",
                        "internalType": "bool"
                    }
                ]
            }
        ],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "extractGenericSwapParameters",
        "inputs": [
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "sendingAssetId",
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
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "receivingAssetId",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "receivingAmount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "extractMainParameters",
        "inputs": [
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "bridge",
                "type": "string",
                "internalType": "string"
            },
            {
                "name": "sendingAssetId",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "receiver",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "destinationChainId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "hasSourceSwaps",
                "type": "bool",
                "internalType": "bool"
            },
            {
                "name": "hasDestinationCall",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "extractNonEVMAddress",
        "inputs": [
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "nonEVMAddress",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "extractSwapData",
        "inputs": [
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "swapData",
                "type": "tuple[]",
                "internalType": "struct LibSwap.SwapData[]",
                "components": [
                    {
                        "name": "callTo",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "approveTo",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "sendingAssetId",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "receivingAssetId",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "fromAmount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "callData",
                        "type": "bytes",
                        "internalType": "bytes"
                    },
                    {
                        "name": "requiresDeposit",
                        "type": "bool",
                        "internalType": "bool"
                    }
                ]
            }
        ],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "validateCalldata",
        "inputs": [
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "bridge",
                "type": "string",
                "internalType": "string"
            },
            {
                "name": "sendingAssetId",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "receiver",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "destinationChainId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "hasSourceSwaps",
                "type": "bool",
                "internalType": "bool"
            },
            {
                "name": "hasDestinationCall",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [
            {
                "name": "isValid",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "validateDestinationCalldata",
        "inputs": [
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "callTo",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "dstCalldata",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "isValid",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "pure"
    },
    {
        "type": "error",
        "name": "InvalidCallData",
        "inputs": []
    }
];
