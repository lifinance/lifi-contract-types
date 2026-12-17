"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ERC4626AdapterAbi = void 0;
exports.ERC4626AdapterAbi = [
    {
        "type": "function",
        "name": "deposit",
        "inputs": [
            {
                "name": "_asset",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_underlying",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_assets",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "deposited",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "maxDepositableValue",
        "inputs": [
            {
                "name": "_underlying",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_holder",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "assets",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "maxWithdrawableValue",
        "inputs": [
            {
                "name": "_underlying",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_holder",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "assets",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "resolveAsset",
        "inputs": [
            {
                "name": "_underlying",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "asset",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "totalAssets",
        "inputs": [
            {
                "name": "_underlying",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_holder",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "assets",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "withdraw",
        "inputs": [
            {
                "name": "_asset",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_underlying",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_assets",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "withdrawn",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "error",
        "name": "AssetResolutionFailed",
        "inputs": []
    },
    {
        "type": "error",
        "name": "DirectCallNotAllowed",
        "inputs": []
    },
    {
        "type": "error",
        "name": "SafeERC20FailedOperation",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    }
];
