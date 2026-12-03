"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExecutorAbi = void 0;
exports.ExecutorAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "_erc20Proxy",
                "type": "address",
                "internalType": "address"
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
        "type": "receive",
        "stateMutability": "payable"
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
        "name": "erc20Proxy",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract IERC20Proxy"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "onERC1155BatchReceived",
        "inputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "",
                "type": "uint256[]",
                "internalType": "uint256[]"
            },
            {
                "name": "",
                "type": "uint256[]",
                "internalType": "uint256[]"
            },
            {
                "name": "",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bytes4",
                "internalType": "bytes4"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "onERC1155Received",
        "inputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bytes4",
                "internalType": "bytes4"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "onERC721Received",
        "inputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bytes4",
                "internalType": "bytes4"
            }
        ],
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
        "name": "supportsInterface",
        "inputs": [
            {
                "name": "interfaceId",
                "type": "bytes4",
                "internalType": "bytes4"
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
        "name": "swapAndCompleteBridgeTokens",
        "inputs": [
            {
                "name": "_transactionId",
                "type": "bytes32",
                "internalType": "bytes32"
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
                "name": "_transferredAssetId",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_receiver",
                "type": "address",
                "internalType": "address payable"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "swapAndExecute",
        "inputs": [
            {
                "name": "_transactionId",
                "type": "bytes32",
                "internalType": "bytes32"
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
                "name": "_transferredAssetId",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_receiver",
                "type": "address",
                "internalType": "address payable"
            },
            {
                "name": "_amount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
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
        "type": "function",
        "name": "withdrawToken",
        "inputs": [
            {
                "name": "assetId",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "receiver",
                "type": "address",
                "internalType": "address payable"
            },
            {
                "name": "amount",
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
        "name": "ERC20ProxySet",
        "inputs": [
            {
                "name": "proxy",
                "type": "address",
                "indexed": true,
                "internalType": "address"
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
        "type": "event",
        "name": "TokensWithdrawn",
        "inputs": [
            {
                "name": "assetId",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "receiver",
                "type": "address",
                "indexed": false,
                "internalType": "address payable"
            },
            {
                "name": "amount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "ExternalCallFailed",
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
        "name": "NoSwapFromZeroBalance",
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
        "name": "ReentrancyError",
        "inputs": []
    },
    {
        "type": "error",
        "name": "UnAuthorized",
        "inputs": []
    }
];
