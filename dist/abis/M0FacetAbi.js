"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.M0FacetAbi = void 0;
exports.M0FacetAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "_orderBook",
                "type": "address",
                "internalType": "contract IM0OrderBook"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "M0_ORDER_BOOK",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract IM0OrderBook"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "startBridgeTokensViaM0",
        "inputs": [
            {
                "name": "_bridgeData",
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
                "name": "_m0Data",
                "type": "tuple",
                "internalType": "struct M0Facet.M0Data",
                "components": [
                    {
                        "name": "receiverAddress",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "refundRecipient",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "orderOwner",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "tokenOut",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "solver",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "amountOut",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "fillDeadline",
                        "type": "uint32",
                        "internalType": "uint32"
                    }
                ]
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "swapAndStartBridgeTokensViaM0",
        "inputs": [
            {
                "name": "_bridgeData",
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
                "name": "_swapData",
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
            },
            {
                "name": "_m0Data",
                "type": "tuple",
                "internalType": "struct M0Facet.M0Data",
                "components": [
                    {
                        "name": "receiverAddress",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "refundRecipient",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "orderOwner",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "tokenOut",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "solver",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "amountOut",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "fillDeadline",
                        "type": "uint32",
                        "internalType": "uint32"
                    }
                ]
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    },
    {
        "type": "event",
        "name": "AssetSwapped",
        "inputs": [
            {
                "name": "transactionId",
                "type": "bytes32",
                "indexed": false,
                "internalType": "bytes32"
            },
            {
                "name": "dex",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "fromAssetId",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "toAssetId",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "fromAmount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "toAmount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "timestamp",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "BridgeToNonEVMChain",
        "inputs": [
            {
                "name": "transactionId",
                "type": "bytes32",
                "indexed": true,
                "internalType": "bytes32"
            },
            {
                "name": "destinationChainId",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "receiver",
                "type": "bytes",
                "indexed": false,
                "internalType": "bytes"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "BridgeToNonEVMChainBytes32",
        "inputs": [
            {
                "name": "transactionId",
                "type": "bytes32",
                "indexed": true,
                "internalType": "bytes32"
            },
            {
                "name": "destinationChainId",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "receiver",
                "type": "bytes32",
                "indexed": false,
                "internalType": "bytes32"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "LiFiGenericSwapCompleted",
        "inputs": [
            {
                "name": "transactionId",
                "type": "bytes32",
                "indexed": true,
                "internalType": "bytes32"
            },
            {
                "name": "integrator",
                "type": "string",
                "indexed": false,
                "internalType": "string"
            },
            {
                "name": "referrer",
                "type": "string",
                "indexed": false,
                "internalType": "string"
            },
            {
                "name": "receiver",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "fromAssetId",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "toAssetId",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "fromAmount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "toAmount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "LiFiSwappedGeneric",
        "inputs": [
            {
                "name": "transactionId",
                "type": "bytes32",
                "indexed": true,
                "internalType": "bytes32"
            },
            {
                "name": "integrator",
                "type": "string",
                "indexed": false,
                "internalType": "string"
            },
            {
                "name": "referrer",
                "type": "string",
                "indexed": false,
                "internalType": "string"
            },
            {
                "name": "fromAssetId",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "toAssetId",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "fromAmount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "toAmount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "LiFiTransferCompleted",
        "inputs": [
            {
                "name": "transactionId",
                "type": "bytes32",
                "indexed": true,
                "internalType": "bytes32"
            },
            {
                "name": "receivingAssetId",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "receiver",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "timestamp",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "LiFiTransferRecovered",
        "inputs": [
            {
                "name": "transactionId",
                "type": "bytes32",
                "indexed": true,
                "internalType": "bytes32"
            },
            {
                "name": "receivingAssetId",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "receiver",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "timestamp",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "LiFiTransferStarted",
        "inputs": [
            {
                "name": "bridgeData",
                "type": "tuple",
                "indexed": false,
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
        "anonymous": false
    },
    {
        "type": "error",
        "name": "ContractCallNotAllowed",
        "inputs": []
    },
    {
        "type": "error",
        "name": "CumulativeSlippageTooHigh",
        "inputs": [
            {
                "name": "minAmount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "receivedAmount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "InformationMismatch",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidAmount",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidCallData",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidConfig",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidContract",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidNonEVMReceiver",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidReceiver",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NativeAssetNotSupported",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NoSwapDataProvided",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NoSwapFromZeroBalance",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NullAddrIsNotAValidSpender",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ReentrancyError",
        "inputs": []
    }
];
