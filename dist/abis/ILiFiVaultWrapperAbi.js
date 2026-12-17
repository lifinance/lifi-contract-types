"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ILiFiVaultWrapperAbi = void 0;
exports.ILiFiVaultWrapperAbi = [
    {
        "type": "function",
        "name": "deposit",
        "inputs": [
            {
                "name": "_assets",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_receiver",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_minShares",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "shares",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "initialize",
        "inputs": [
            {
                "name": "_underlying",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_adapter",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_vaultWrapperAdmin",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_integratorShareBps",
                "type": "uint16[4]",
                "internalType": "uint16[4]"
            },
            {
                "name": "_fees",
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
                "name": "_receivers",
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
            },
            {
                "name": "_accessGate",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "mint",
        "inputs": [
            {
                "name": "_shares",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_receiver",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_maxAssets",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "assets",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "redeem",
        "inputs": [
            {
                "name": "_shares",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_receiver",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_owner",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_minAssets",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "assets",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "withdraw",
        "inputs": [
            {
                "name": "_assets",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_receiver",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_owner",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_maxShares",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "shares",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "event",
        "name": "AccessGateUpdated",
        "inputs": [
            {
                "name": "accessGate",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "AssetFeeCharged",
        "inputs": [
            {
                "name": "feeType",
                "type": "uint8",
                "indexed": true,
                "internalType": "enum FeeType"
            },
            {
                "name": "feeAssets",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "integratorAssets",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "DilutionFeeAccrued",
        "inputs": [
            {
                "name": "feeType",
                "type": "uint8",
                "indexed": true,
                "internalType": "enum FeeType"
            },
            {
                "name": "feeShares",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "integratorShares",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "FeeConfigUpdated",
        "inputs": [
            {
                "name": "feeType",
                "type": "uint8",
                "indexed": true,
                "internalType": "enum FeeType"
            },
            {
                "name": "newRateBps",
                "type": "uint16",
                "indexed": false,
                "internalType": "uint16"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "FeePoolDistributed",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "lifiAmount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "integratorAmount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "IntegratorPayoutRetained",
        "inputs": [
            {
                "name": "receiver",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "token",
                "type": "address",
                "indexed": true,
                "internalType": "address"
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
        "type": "event",
        "name": "LifiPayoutRetained",
        "inputs": [
            {
                "name": "recipient",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "token",
                "type": "address",
                "indexed": true,
                "internalType": "address"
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
        "type": "event",
        "name": "PauseSet",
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
        "name": "ReceiversSet",
        "inputs": [
            {
                "name": "receivers",
                "type": "tuple[]",
                "indexed": false,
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
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "VaultWrapperConfigured",
        "inputs": [
            {
                "name": "asset",
                "type": "address",
                "indexed": true,
                "internalType": "address"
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
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "vaultWrapperAdmin",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "AccountNotAllowed",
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
        "name": "AccountSanctioned",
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
        "name": "AdapterDepositShortfall",
        "inputs": [
            {
                "name": "expected",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "actual",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "AdapterWithdrawShortfall",
        "inputs": [
            {
                "name": "expected",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "actual",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "AssetDecimalsUnavailable",
        "inputs": []
    },
    {
        "type": "error",
        "name": "DepositsPaused",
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
        "name": "InvalidFeeType",
        "inputs": [
            {
                "name": "feeType",
                "type": "uint8",
                "internalType": "uint8"
            }
        ]
    },
    {
        "type": "error",
        "name": "InvalidIntegratorShareBps",
        "inputs": [
            {
                "name": "integratorShareBps",
                "type": "uint16",
                "internalType": "uint16"
            }
        ]
    },
    {
        "type": "error",
        "name": "InvalidReceiverCount",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotFactory",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ReceiverBpsSumNot100",
        "inputs": []
    },
    {
        "type": "error",
        "name": "RenounceDisabled",
        "inputs": []
    },
    {
        "type": "error",
        "name": "SlippageExceeded",
        "inputs": [
            {
                "name": "actual",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "bound",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "TransferNotAllowed",
        "inputs": [
            {
                "name": "from",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "ZeroAddress",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ZeroReceiver",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ZeroSharesMinted",
        "inputs": [
            {
                "name": "assets",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    }
];
