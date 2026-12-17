"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ILiFiVaultWrapperFactoryAbi = void 0;
exports.ILiFiVaultWrapperFactoryAbi = [
    {
        "type": "function",
        "name": "feeBounds",
        "inputs": [
            {
                "name": "_feeType",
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
        "name": "NotOnboardingManager",
        "inputs": []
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
