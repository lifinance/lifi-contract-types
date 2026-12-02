"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Permit2ProxyAbi = void 0;
exports.Permit2ProxyAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "_lifiDiamond",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_permit2",
                "type": "address",
                "internalType": "contract ISignatureTransfer"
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
        "name": "LIFI_DIAMOND",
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
        "name": "PERMIT2",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract ISignatureTransfer"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "PERMIT_WITH_WITNESS_TYPEHASH",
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
        "name": "WITNESS_TYPEHASH",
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
        "name": "WITNESS_TYPE_STRING",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "string",
                "internalType": "string"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "callDiamondWithEIP2612Signature",
        "inputs": [
            {
                "name": "tokenAddress",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "deadline",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "v",
                "type": "uint8",
                "internalType": "uint8"
            },
            {
                "name": "r",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "s",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "diamondCalldata",
                "type": "bytes",
                "internalType": "bytes"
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
    },
    {
        "type": "function",
        "name": "callDiamondWithPermit2",
        "inputs": [
            {
                "name": "_diamondCalldata",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "_permit",
                "type": "tuple",
                "internalType": "struct ISignatureTransfer.PermitTransferFrom",
                "components": [
                    {
                        "name": "permitted",
                        "type": "tuple",
                        "internalType": "struct ISignatureTransfer.TokenPermissions",
                        "components": [
                            {
                                "name": "token",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "amount",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "nonce",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "deadline",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            },
            {
                "name": "_signature",
                "type": "bytes",
                "internalType": "bytes"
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
    },
    {
        "type": "function",
        "name": "callDiamondWithPermit2Witness",
        "inputs": [
            {
                "name": "_diamondCalldata",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "_signer",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_permit",
                "type": "tuple",
                "internalType": "struct ISignatureTransfer.PermitTransferFrom",
                "components": [
                    {
                        "name": "permitted",
                        "type": "tuple",
                        "internalType": "struct ISignatureTransfer.TokenPermissions",
                        "components": [
                            {
                                "name": "token",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "amount",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "nonce",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "deadline",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            },
            {
                "name": "_signature",
                "type": "bytes",
                "internalType": "bytes"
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
        "name": "getPermit2MsgHash",
        "inputs": [
            {
                "name": "_diamondCalldata",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "_assetId",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_nonce",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_deadline",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "msgHash",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "nextNonce",
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "nonce",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "nextNonceAfter",
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "start",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "nonce",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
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
        "name": "CallToDiamondFailed",
        "inputs": [
            {
                "name": "",
                "type": "bytes",
                "internalType": "bytes"
            }
        ]
    },
    {
        "type": "error",
        "name": "ExternalCallFailed",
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
    }
];
