"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcrossFacetPackedV4Abi = void 0;
exports.AcrossFacetPackedV4Abi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "_spokePool",
                "type": "address",
                "internalType": "contract IAcrossSpokePoolV4"
            },
            {
                "name": "_wrappedNative",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "_owner",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "SPOKEPOOL",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract IAcrossSpokePoolV4"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "WRAPPED_NATIVE",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "cancelOwnershipTransfer",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "confirmOwnershipTransfer",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "decode_startBridgeTokensViaAcrossV4ERC20Packed",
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
                "name": "acrossData",
                "type": "tuple",
                "internalType": "struct AcrossFacetV4.AcrossV4Data",
                "components": [
                    {
                        "name": "receiverAddress",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "refundAddress",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "sendingAssetId",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "receivingAssetId",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "outputAmount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "outputAmountMultiplier",
                        "type": "uint128",
                        "internalType": "uint128"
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
            }
        ],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "decode_startBridgeTokensViaAcrossV4NativePacked",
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
                "name": "acrossData",
                "type": "tuple",
                "internalType": "struct AcrossFacetV4.AcrossV4Data",
                "components": [
                    {
                        "name": "receiverAddress",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "refundAddress",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "sendingAssetId",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "receivingAssetId",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "outputAmount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "outputAmountMultiplier",
                        "type": "uint128",
                        "internalType": "uint128"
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
            }
        ],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "encode_startBridgeTokensViaAcrossV4ERC20Packed",
        "inputs": [
            {
                "name": "_parameters",
                "type": "tuple",
                "internalType": "struct AcrossFacetPackedV4.PackedParameters",
                "components": [
                    {
                        "name": "transactionId",
                        "type": "bytes8",
                        "internalType": "bytes8"
                    },
                    {
                        "name": "receiver",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "depositor",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "destinationChainId",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "receivingAssetId",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "outputAmount",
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
                "name": "sendingAssetId",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "inputAmount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "encode_startBridgeTokensViaAcrossV4NativePacked",
        "inputs": [
            {
                "name": "_parameters",
                "type": "tuple",
                "internalType": "struct AcrossFacetPackedV4.PackedParameters",
                "components": [
                    {
                        "name": "transactionId",
                        "type": "bytes8",
                        "internalType": "bytes8"
                    },
                    {
                        "name": "receiver",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "depositor",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "destinationChainId",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "receivingAssetId",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "outputAmount",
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
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "executeCallAndWithdraw",
        "inputs": [
            {
                "name": "_callTo",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_callData",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "_assetAddress",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_amount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "owner",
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
        "name": "pendingOwner",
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
        "name": "setApprovalForBridge",
        "inputs": [
            {
                "name": "tokensToApprove",
                "type": "address[]",
                "internalType": "address[]"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "startBridgeTokensViaAcrossV4ERC20Min",
        "inputs": [
            {
                "name": "_parameters",
                "type": "tuple",
                "internalType": "struct AcrossFacetPackedV4.PackedParameters",
                "components": [
                    {
                        "name": "transactionId",
                        "type": "bytes8",
                        "internalType": "bytes8"
                    },
                    {
                        "name": "receiver",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "depositor",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "destinationChainId",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "receivingAssetId",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "outputAmount",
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
                "name": "sendingAssetId",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "inputAmount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "startBridgeTokensViaAcrossV4ERC20Packed",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "startBridgeTokensViaAcrossV4NativeMin",
        "inputs": [
            {
                "name": "_parameters",
                "type": "tuple",
                "internalType": "struct AcrossFacetPackedV4.PackedParameters",
                "components": [
                    {
                        "name": "transactionId",
                        "type": "bytes8",
                        "internalType": "bytes8"
                    },
                    {
                        "name": "receiver",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "depositor",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "destinationChainId",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "receivingAssetId",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "outputAmount",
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
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "startBridgeTokensViaAcrossV4NativePacked",
        "inputs": [],
        "outputs": [],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "transferOwnership",
        "inputs": [
            {
                "name": "_newOwner",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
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
        "name": "CallExecutedAndFundsWithdrawn",
        "inputs": [],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "LiFiAcrossTransfer",
        "inputs": [
            {
                "name": "_transactionId",
                "type": "bytes8",
                "indexed": false,
                "internalType": "bytes8"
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
        "name": "OwnershipTransferRequested",
        "inputs": [
            {
                "name": "_from",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "_to",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "OwnershipTransferred",
        "inputs": [
            {
                "name": "previousOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "newOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "InvalidCalldataLength",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidConfig",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidInputAmount",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidReceiver",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NewOwnerMustNotBeSelf",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NoNullOwner",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NoPendingOwnershipTransfer",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotPendingOwner",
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
        "name": "UnAuthorized",
        "inputs": []
    },
    {
        "type": "error",
        "name": "WithdrawFailed",
        "inputs": []
    }
];
