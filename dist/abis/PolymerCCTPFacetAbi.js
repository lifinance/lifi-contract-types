"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolymerCCTPFacetAbi = void 0;
exports.PolymerCCTPFacetAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "_tokenMessenger",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_usdc",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_polymerFeeReceiver",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "POLYMER_FEE_RECEIVER",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address payable"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "TOKEN_MESSENGER",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract ITokenMessenger"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "USDC",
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
        "name": "getChainIdToDomainId",
        "inputs": [
            {
                "name": "_chainId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "domainId",
                "type": "uint32",
                "internalType": "uint32"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "initPolymerCCTP",
        "inputs": [
            {
                "name": "chainIdConfigs",
                "type": "tuple[]",
                "internalType": "struct PolymerCCTPFacet.ChainIdConfig[]",
                "components": [
                    {
                        "name": "chainId",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "domainId",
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
        "name": "setChainIdToDomainId",
        "inputs": [
            {
                "name": "chainIdConfigs",
                "type": "tuple[]",
                "internalType": "struct PolymerCCTPFacet.ChainIdConfig[]",
                "components": [
                    {
                        "name": "chainId",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "domainId",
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
        "name": "startBridgeTokensViaPolymerCCTP",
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
                "name": "_polymerData",
                "type": "tuple",
                "internalType": "struct PolymerCCTPFacet.PolymerCCTPData",
                "components": [
                    {
                        "name": "polymerTokenFee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "maxCCTPFee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "nonEVMReceiver",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "solanaReceiverATA",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "minFinalityThreshold",
                        "type": "uint32",
                        "internalType": "uint32"
                    },
                    {
                        "name": "refundRecipient",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "hookData",
                        "type": "bytes",
                        "internalType": "bytes"
                    }
                ]
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "swapAndStartBridgeTokensViaPolymerCCTP",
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
                "name": "_polymerData",
                "type": "tuple",
                "internalType": "struct PolymerCCTPFacet.PolymerCCTPData",
                "components": [
                    {
                        "name": "polymerTokenFee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "maxCCTPFee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "nonEVMReceiver",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "solanaReceiverATA",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "minFinalityThreshold",
                        "type": "uint32",
                        "internalType": "uint32"
                    },
                    {
                        "name": "refundRecipient",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "hookData",
                        "type": "bytes",
                        "internalType": "bytes"
                    }
                ]
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "unsetChainIdToDomainId",
        "inputs": [
            {
                "name": "_chainId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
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
        "name": "ChainIdToDomainIdSet",
        "inputs": [
            {
                "name": "chainId",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "domainId",
                "type": "uint32",
                "indexed": false,
                "internalType": "uint32"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "ChainIdToDomainIdUnset",
        "inputs": [
            {
                "name": "chainId",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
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
        "type": "event",
        "name": "PolymerCCTPChainMappingsInitialized",
        "inputs": [
            {
                "name": "chainIdConfigs",
                "type": "tuple[]",
                "indexed": false,
                "internalType": "struct PolymerCCTPFacet.ChainIdConfig[]",
                "components": [
                    {
                        "name": "chainId",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "domainId",
                        "type": "uint32",
                        "internalType": "uint32"
                    }
                ]
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "PolymerCCTPFeeSent",
        "inputs": [
            {
                "name": "bridgeAmount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "polymerFee",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "minFinalityThreshold",
                "type": "uint32",
                "indexed": false,
                "internalType": "uint32"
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
        "name": "InvalidSendingToken",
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
        "name": "NotInitialized",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NullAddrIsNotAValidSpender",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NullAddrIsNotAnERC20Token",
        "inputs": []
    },
    {
        "type": "error",
        "name": "OnlyContractOwner",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ReentrancyError",
        "inputs": []
    },
    {
        "type": "error",
        "name": "UnsupportedChainId",
        "inputs": [
            {
                "name": "chainId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    }
];
