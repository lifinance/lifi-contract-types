"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmergencyPauseFacetAbi = void 0;
exports.EmergencyPauseFacetAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "_pauserWallet",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "nonpayable"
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
        "type": "function",
        "name": "pauseDiamond",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "pauserWallet",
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
        "type": "function",
        "name": "removeFacet",
        "inputs": [
            {
                "name": "_facetAddress",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "unpauseDiamond",
        "inputs": [
            {
                "name": "_blacklist",
                "type": "address[]",
                "internalType": "address[]"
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
        "type": "event",
        "name": "EmergencyFacetRemoved",
        "inputs": [
            {
                "name": "facetAddress",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "msgSender",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "EmergencyPaused",
        "inputs": [
            {
                "name": "msgSender",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "EmergencyUnpaused",
        "inputs": [
            {
                "name": "msgSender",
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
        "name": "DiamondIsPaused",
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
        "name": "FacetIsNotRegistered",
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
        "name": "InvalidCallData",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NoFacetToPause",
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
    },
    {
        "type": "error",
        "name": "UnAuthorized",
        "inputs": []
    }
];
