"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibAccessAbi = void 0;
exports.LibAccessAbi = [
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
    }
];
