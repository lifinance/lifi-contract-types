"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WhitelistManagerFacetAbi = void 0;
exports.WhitelistManagerFacetAbi = [
    {
        "type": "function",
        "name": "batchSetContractSelectorWhitelist",
        "inputs": [
            {
                "name": "_contracts",
                "type": "address[]",
                "internalType": "address[]"
            },
            {
                "name": "_selectors",
                "type": "bytes4[]",
                "internalType": "bytes4[]"
            },
            {
                "name": "_whitelisted",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "getAllContractSelectorPairs",
        "inputs": [],
        "outputs": [
            {
                "name": "contracts",
                "type": "address[]",
                "internalType": "address[]"
            },
            {
                "name": "selectors",
                "type": "bytes4[][]",
                "internalType": "bytes4[][]"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getWhitelistedSelectorsForContract",
        "inputs": [
            {
                "name": "_contract",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "selectors",
                "type": "bytes4[]",
                "internalType": "bytes4[]"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "isContractSelectorWhitelisted",
        "inputs": [
            {
                "name": "_contract",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_selector",
                "type": "bytes4",
                "internalType": "bytes4"
            }
        ],
        "outputs": [
            {
                "name": "whitelisted",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "setContractSelectorWhitelist",
        "inputs": [
            {
                "name": "_contract",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_selector",
                "type": "bytes4",
                "internalType": "bytes4"
            },
            {
                "name": "_whitelisted",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "event",
        "name": "ContractSelectorWhitelistChanged",
        "inputs": [
            {
                "name": "contractAddress",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "selector",
                "type": "bytes4",
                "indexed": true,
                "internalType": "bytes4"
            },
            {
                "name": "whitelisted",
                "type": "bool",
                "indexed": true,
                "internalType": "bool"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "CannotAuthoriseSelf",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidCallData",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidConfig",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidContract",
        "inputs": []
    },
    {
        "type": "error",
        "name": "UnAuthorized",
        "inputs": []
    }
];
