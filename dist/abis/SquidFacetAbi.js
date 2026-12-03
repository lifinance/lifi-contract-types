"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SquidFacetAbi = void 0;
exports.SquidFacetAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "_squidRouter",
                "type": "address",
                "internalType": "contract ISquidRouter"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "startBridgeTokensViaSquid",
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
                "name": "_squidData",
                "type": "tuple",
                "internalType": "struct SquidFacet.SquidData",
                "components": [
                    {
                        "name": "routeType",
                        "type": "uint8",
                        "internalType": "enum SquidFacet.RouteType"
                    },
                    {
                        "name": "destinationChain",
                        "type": "string",
                        "internalType": "string"
                    },
                    {
                        "name": "destinationAddress",
                        "type": "string",
                        "internalType": "string"
                    },
                    {
                        "name": "bridgedTokenSymbol",
                        "type": "string",
                        "internalType": "string"
                    },
                    {
                        "name": "depositAssetId",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "sourceCalls",
                        "type": "tuple[]",
                        "internalType": "struct ISquidMulticall.Call[]",
                        "components": [
                            {
                                "name": "callType",
                                "type": "uint8",
                                "internalType": "enum ISquidMulticall.CallType"
                            },
                            {
                                "name": "target",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "value",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "callData",
                                "type": "bytes",
                                "internalType": "bytes"
                            },
                            {
                                "name": "payload",
                                "type": "bytes",
                                "internalType": "bytes"
                            }
                        ]
                    },
                    {
                        "name": "payload",
                        "type": "bytes",
                        "internalType": "bytes"
                    },
                    {
                        "name": "fee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "enableExpress",
                        "type": "bool",
                        "internalType": "bool"
                    }
                ]
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "swapAndStartBridgeTokensViaSquid",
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
                "name": "_squidData",
                "type": "tuple",
                "internalType": "struct SquidFacet.SquidData",
                "components": [
                    {
                        "name": "routeType",
                        "type": "uint8",
                        "internalType": "enum SquidFacet.RouteType"
                    },
                    {
                        "name": "destinationChain",
                        "type": "string",
                        "internalType": "string"
                    },
                    {
                        "name": "destinationAddress",
                        "type": "string",
                        "internalType": "string"
                    },
                    {
                        "name": "bridgedTokenSymbol",
                        "type": "string",
                        "internalType": "string"
                    },
                    {
                        "name": "depositAssetId",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "sourceCalls",
                        "type": "tuple[]",
                        "internalType": "struct ISquidMulticall.Call[]",
                        "components": [
                            {
                                "name": "callType",
                                "type": "uint8",
                                "internalType": "enum ISquidMulticall.CallType"
                            },
                            {
                                "name": "target",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "value",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "callData",
                                "type": "bytes",
                                "internalType": "bytes"
                            },
                            {
                                "name": "payload",
                                "type": "bytes",
                                "internalType": "bytes"
                            }
                        ]
                    },
                    {
                        "name": "payload",
                        "type": "bytes",
                        "internalType": "bytes"
                    },
                    {
                        "name": "fee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "enableExpress",
                        "type": "bool",
                        "internalType": "bool"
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
        "name": "CannotBridgeToSameNetwork",
        "inputs": []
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
        "name": "HexLengthInsufficient",
        "inputs": []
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
        "name": "InvalidContract",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidReceiver",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidRouteType",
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
