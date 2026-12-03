"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShortStringsAbi = void 0;
exports.ShortStringsAbi = [
    {
        "type": "error",
        "name": "InvalidShortString",
        "inputs": []
    },
    {
        "type": "error",
        "name": "StringTooLong",
        "inputs": [
            {
                "name": "str",
                "type": "string",
                "internalType": "string"
            }
        ]
    }
];
