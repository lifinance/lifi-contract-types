"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IDiamondLoupeAbi = void 0;
exports.IDiamondLoupeAbi = [
    {
        "type": "function",
        "name": "facetAddress",
        "inputs": [
            {
                "name": "_functionSelector",
                "type": "bytes4",
                "internalType": "bytes4"
            }
        ],
        "outputs": [
            {
                "name": "facetAddress_",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "facetAddresses",
        "inputs": [],
        "outputs": [
            {
                "name": "facetAddresses_",
                "type": "address[]",
                "internalType": "address[]"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "facetFunctionSelectors",
        "inputs": [
            {
                "name": "_facet",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "facetFunctionSelectors_",
                "type": "bytes4[]",
                "internalType": "bytes4[]"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "facets",
        "inputs": [],
        "outputs": [
            {
                "name": "facets_",
                "type": "tuple[]",
                "internalType": "struct IDiamondLoupe.Facet[]",
                "components": [
                    {
                        "name": "facetAddress",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "functionSelectors",
                        "type": "bytes4[]",
                        "internalType": "bytes4[]"
                    }
                ]
            }
        ],
        "stateMutability": "view"
    }
];
