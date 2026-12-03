"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DiamondCutFacetAbi = void 0;
exports.DiamondCutFacetAbi = [
    {
        "type": "function",
        "name": "diamondCut",
        "inputs": [
            {
                "name": "_diamondCut",
                "type": "tuple[]",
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
                "internalType": "address"
            },
            {
                "name": "_calldata",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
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
    },
    {
        "type": "error",
        "name": "OnlyContractOwner",
        "inputs": []
    }
];
