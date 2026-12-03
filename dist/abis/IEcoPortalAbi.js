"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IEcoPortalAbi = void 0;
exports.IEcoPortalAbi = [
    {
        "type": "function",
        "name": "getRewardStatus",
        "inputs": [
            {
                "name": "intentHash",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "outputs": [
            {
                "name": "status",
                "type": "uint8",
                "internalType": "enum IEcoPortal.Status"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "publishAndFund",
        "inputs": [
            {
                "name": "destination",
                "type": "uint64",
                "internalType": "uint64"
            },
            {
                "name": "route",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "reward",
                "type": "tuple",
                "internalType": "struct IEcoPortal.Reward",
                "components": [
                    {
                        "name": "deadline",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "creator",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "prover",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "nativeAmount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "tokens",
                        "type": "tuple[]",
                        "internalType": "struct IEcoPortal.TokenAmount[]",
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
                    }
                ]
            },
            {
                "name": "allowPartial",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [
            {
                "name": "intentHash",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "vault",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "payable"
    }
];
