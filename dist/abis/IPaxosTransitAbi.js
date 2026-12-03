"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IPaxosTransitAbi = void 0;
exports.IPaxosTransitAbi = [
    {
        "type": "function",
        "name": "submitOrder",
        "inputs": [
            {
                "name": "quote",
                "type": "tuple",
                "internalType": "struct IPaxosTransit.Quote",
                "components": [
                    {
                        "name": "route",
                        "type": "tuple",
                        "internalType": "struct IPaxosTransit.Route",
                        "components": [
                            {
                                "name": "destEID",
                                "type": "uint32",
                                "internalType": "uint32"
                            },
                            {
                                "name": "offerAsset",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "wantAsset",
                                "type": "address",
                                "internalType": "address"
                            }
                        ]
                    },
                    {
                        "name": "offerAmount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "receiver",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "protocolFee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "integratorFee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "integratorFeeReceiver",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "distributorCode",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "deadline",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "salt",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    }
                ]
            },
            {
                "name": "signature",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "uuid",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "thisChainEID",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint32",
                "internalType": "uint32"
            }
        ],
        "stateMutability": "view"
    }
];
