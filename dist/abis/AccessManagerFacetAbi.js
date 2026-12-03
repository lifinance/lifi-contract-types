"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccessManagerFacetAbi = void 0;
exports.AccessManagerFacetAbi = [
    {
        "type": "function",
        "name": "addressCanExecuteMethod",
        "inputs": [
            {
                "name": "_selector",
                "type": "bytes4",
                "internalType": "bytes4"
            },
            {
                "name": "_executor",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "setCanExecute",
        "inputs": [
            {
                "name": "_selector",
                "type": "bytes4",
                "internalType": "bytes4"
            },
            {
                "name": "_executor",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_canExecute",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "event",
        "name": "AccessGranted",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "method",
                "type": "bytes4",
                "indexed": true,
                "internalType": "bytes4"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "AccessRevoked",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "method",
                "type": "bytes4",
                "indexed": true,
                "internalType": "bytes4"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "ExecutionAllowed",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "method",
                "type": "bytes4",
                "indexed": true,
                "internalType": "bytes4"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "ExecutionDenied",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "method",
                "type": "bytes4",
                "indexed": true,
                "internalType": "bytes4"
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
        "name": "OnlyContractOwner",
        "inputs": []
    }
];
