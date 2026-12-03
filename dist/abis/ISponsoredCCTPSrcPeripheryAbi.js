"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ISponsoredCCTPSrcPeripheryAbi = void 0;
exports.ISponsoredCCTPSrcPeripheryAbi = [
    {
        "type": "function",
        "name": "depositForBurn",
        "inputs": [
            {
                "name": "quote",
                "type": "tuple",
                "internalType": "struct ISponsoredCCTPSrcPeriphery.SponsoredCCTPQuote",
                "components": [
                    {
                        "name": "sourceDomain",
                        "type": "uint32",
                        "internalType": "uint32"
                    },
                    {
                        "name": "destinationDomain",
                        "type": "uint32",
                        "internalType": "uint32"
                    },
                    {
                        "name": "mintRecipient",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "amount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "burnToken",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "destinationCaller",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "maxFee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "minFinalityThreshold",
                        "type": "uint32",
                        "internalType": "uint32"
                    },
                    {
                        "name": "nonce",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "deadline",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "maxBpsToSponsor",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "maxUserSlippageBps",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "finalRecipient",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "finalToken",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "destinationDex",
                        "type": "uint32",
                        "internalType": "uint32"
                    },
                    {
                        "name": "accountCreationMode",
                        "type": "uint8",
                        "internalType": "uint8"
                    },
                    {
                        "name": "executionMode",
                        "type": "uint8",
                        "internalType": "uint8"
                    },
                    {
                        "name": "actionData",
                        "type": "bytes",
                        "internalType": "bytes"
                    }
                ]
            },
            {
                "name": "signature",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    }
];
