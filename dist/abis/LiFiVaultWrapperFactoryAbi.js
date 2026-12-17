"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LiFiVaultWrapperFactoryAbi = void 0;
exports.LiFiVaultWrapperFactoryAbi = [
    {
        "type": "constructor",
        "inputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "acceptOwnership",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "allowedUnderlying",
        "inputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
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
        "name": "approvedAdapter",
        "inputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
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
        "name": "approvedIntegratorDeployer",
        "inputs": [
            {
                "name": "",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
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
        "name": "beacon",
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
        "name": "defaultIntegratorShareBps",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "deploy",
        "inputs": [
            {
                "name": "_params",
                "type": "tuple",
                "internalType": "struct DeployParams",
                "components": [
                    {
                        "name": "namespace",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "vaultWrapperAdmin",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "adapter",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "underlying",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "nonce",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "fees",
                        "type": "tuple",
                        "internalType": "struct FeeConfig",
                        "components": [
                            {
                                "name": "rateBps",
                                "type": "uint16[4]",
                                "internalType": "uint16[4]"
                            }
                        ]
                    },
                    {
                        "name": "integratorShareBps",
                        "type": "uint16[4]",
                        "internalType": "uint16[4]"
                    },
                    {
                        "name": "accessGate",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "receivers",
                        "type": "tuple[]",
                        "internalType": "struct FeeReceiver[]",
                        "components": [
                            {
                                "name": "wallet",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "bps",
                                "type": "uint16",
                                "internalType": "uint16"
                            }
                        ]
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "instance",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "emergencyPauser",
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
        "name": "feeBounds",
        "inputs": [
            {
                "name": "",
                "type": "uint8",
                "internalType": "enum FeeType"
            }
        ],
        "outputs": [
            {
                "name": "minBps",
                "type": "uint16",
                "internalType": "uint16"
            },
            {
                "name": "maxBps",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "globalPause",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "globalPaused",
        "inputs": [],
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
        "name": "globalUnpause",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "initialize",
        "inputs": [
            {
                "name": "_params",
                "type": "tuple",
                "internalType": "struct FactoryInitParams",
                "components": [
                    {
                        "name": "beacon",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "owner",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "emergencyPauser",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "onboardingManager",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "lifiFeeRecipient",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "adapter",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "allowedUnderlyings",
                        "type": "address[]",
                        "internalType": "address[]"
                    },
                    {
                        "name": "feeBounds",
                        "type": "tuple[4]",
                        "internalType": "struct FeeBounds[4]",
                        "components": [
                            {
                                "name": "minBps",
                                "type": "uint16",
                                "internalType": "uint16"
                            },
                            {
                                "name": "maxBps",
                                "type": "uint16",
                                "internalType": "uint16"
                            }
                        ]
                    },
                    {
                        "name": "defaultIntegratorShareBps",
                        "type": "uint16",
                        "internalType": "uint16"
                    }
                ]
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "isInstance",
        "inputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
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
        "name": "lifiFeeRecipient",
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
        "name": "onboardingManager",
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
        "name": "predictAddress",
        "inputs": [
            {
                "name": "_namespace",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "_adapter",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_underlying",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_nonce",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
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
        "name": "renounceOwnership",
        "inputs": [],
        "outputs": [],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "setAdapterApproved",
        "inputs": [
            {
                "name": "_adapter",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_approved",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setApprovedIntegratorDeployer",
        "inputs": [
            {
                "name": "_namespace",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "_deployer",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setDefaultSplit",
        "inputs": [
            {
                "name": "_integratorBps",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setEmergencyPauser",
        "inputs": [
            {
                "name": "_newPauser",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setFeeBounds",
        "inputs": [
            {
                "name": "_feeType",
                "type": "uint8",
                "internalType": "enum FeeType"
            },
            {
                "name": "_minBps",
                "type": "uint16",
                "internalType": "uint16"
            },
            {
                "name": "_maxBps",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setLifiFeeRecipient",
        "inputs": [
            {
                "name": "_recipient",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setOnboardingManager",
        "inputs": [
            {
                "name": "_newManager",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setUnderlyingAllowed",
        "inputs": [
            {
                "name": "_underlying",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_allowed",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "transferOwnership",
        "inputs": [
            {
                "name": "newOwner",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "event",
        "name": "AdapterApprovedSet",
        "inputs": [
            {
                "name": "adapter",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "approved",
                "type": "bool",
                "indexed": false,
                "internalType": "bool"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "DefaultSplitSet",
        "inputs": [
            {
                "name": "integratorBps",
                "type": "uint16",
                "indexed": false,
                "internalType": "uint16"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "FeeBoundsSet",
        "inputs": [
            {
                "name": "feeType",
                "type": "uint8",
                "indexed": true,
                "internalType": "enum FeeType"
            },
            {
                "name": "minBps",
                "type": "uint16",
                "indexed": false,
                "internalType": "uint16"
            },
            {
                "name": "maxBps",
                "type": "uint16",
                "indexed": false,
                "internalType": "uint16"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "GlobalPauseSet",
        "inputs": [
            {
                "name": "paused",
                "type": "bool",
                "indexed": false,
                "internalType": "bool"
            },
            {
                "name": "by",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Initialized",
        "inputs": [
            {
                "name": "version",
                "type": "uint64",
                "indexed": false,
                "internalType": "uint64"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "IntegratorDeployerSet",
        "inputs": [
            {
                "name": "namespace",
                "type": "bytes32",
                "indexed": true,
                "internalType": "bytes32"
            },
            {
                "name": "deployer",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "LifiFeeRecipientSet",
        "inputs": [
            {
                "name": "recipient",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "OwnershipTransferStarted",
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
        "name": "RoleRotated",
        "inputs": [
            {
                "name": "role",
                "type": "bytes32",
                "indexed": true,
                "internalType": "bytes32"
            },
            {
                "name": "oldAddr",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "newAddr",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "UnderlyingAllowedSet",
        "inputs": [
            {
                "name": "underlying",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "allowed",
                "type": "bool",
                "indexed": false,
                "internalType": "bool"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "WrapperDeployed",
        "inputs": [
            {
                "name": "instance",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "namespace",
                "type": "bytes32",
                "indexed": true,
                "internalType": "bytes32"
            },
            {
                "name": "underlying",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "adapter",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "asset",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "vaultWrapperAdmin",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "integratorShareBps",
                "type": "uint16[4]",
                "indexed": false,
                "internalType": "uint16[4]"
            },
            {
                "name": "nonce",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "salt",
                "type": "bytes32",
                "indexed": false,
                "internalType": "bytes32"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "AdapterNotApproved",
        "inputs": []
    },
    {
        "type": "error",
        "name": "Create2EmptyBytecode",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FailedDeployment",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FeeRateAboveCap",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FeeRateOutOfBounds",
        "inputs": [
            {
                "name": "rateBps",
                "type": "uint16",
                "internalType": "uint16"
            },
            {
                "name": "minBps",
                "type": "uint16",
                "internalType": "uint16"
            },
            {
                "name": "maxBps",
                "type": "uint16",
                "internalType": "uint16"
            }
        ]
    },
    {
        "type": "error",
        "name": "InsufficientBalance",
        "inputs": [
            {
                "name": "balance",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "needed",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "IntegratorShareAboveDefault",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidContract",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidFeeBounds",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidInitialization",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidSplit",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotApprovedDeployer",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotEmergencyPauser",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotInitializing",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotOnboardingManager",
        "inputs": []
    },
    {
        "type": "error",
        "name": "OwnableInvalidOwner",
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "OwnableUnauthorizedAccount",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "RenounceDisabled",
        "inputs": []
    },
    {
        "type": "error",
        "name": "UnderlyingNotAllowed",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ZeroAddress",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ZeroNamespace",
        "inputs": []
    }
];
