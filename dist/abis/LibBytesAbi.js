"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibBytesAbi = void 0;
exports.LibBytesAbi = [
    {
        "type": "error",
        "name": "AddressOutOfBounds",
        "inputs": []
    },
    {
        "type": "error",
        "name": "HexLengthInsufficient",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotAnAddress",
        "inputs": [
            {
                "name": "value",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ]
    },
    {
        "type": "error",
        "name": "SliceOutOfBounds",
        "inputs": []
    },
    {
        "type": "error",
        "name": "SliceOverflow",
        "inputs": []
    }
];
