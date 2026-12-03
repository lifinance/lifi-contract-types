"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IDiamondCutAbi = void 0;
exports.IDiamondCutAbi = [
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
    }
];
