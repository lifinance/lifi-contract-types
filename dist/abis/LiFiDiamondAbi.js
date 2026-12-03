"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LiFiDiamondAbi = void 0;
exports.LiFiDiamondAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "_contractOwner",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_diamondCutFacet",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "payable"
    },
    {
        "type": "fallback",
        "stateMutability": "payable"
    },
    {
        "type": "receive",
        "stateMutability": "payable"
    },
    {
        "type": "event",
        "name": "DiamondCut",
        "inputs": [
            {
                "name": "_diamondCut",
                "type": "tuple[]",
                "indexed": false,
                "internalType": "struct LibDiamond.FacetCut[]",
                "components": [
                    {
                        "name": "facetAddress",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "action",
                        "type": "uint8",
                        "internalType": "enum LibDiamond.FacetCutAction"
                    },
                    {
                        "name": "functionSelectors",
                        "type": "bytes4[]",
                        "internalType": "bytes4[]"
                    }
                ]
            },
            {
                "name": "_init",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "_calldata",
                "type": "bytes",
                "indexed": false,
                "internalType": "bytes"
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
        "name": "CalldataEmptyButInitNotZero",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FacetAddressIsNotZero",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FacetAddressIsZero",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FacetContainsNoCode",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FunctionAlreadyExists",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FunctionDoesNotExist",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FunctionIsImmutable",
        "inputs": []
    },
    {
        "type": "error",
        "name": "IncorrectFacetCutAction",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InitReverted",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InitZeroButCalldataNotEmpty",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NoSelectorsInFace",
        "inputs": []
    }
];
