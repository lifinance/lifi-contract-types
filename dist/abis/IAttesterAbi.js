"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IAttesterAbi = void 0;
exports.IAttesterAbi = [
    {
        "type": "function",
        "name": "attest",
        "inputs": [
            {
                "name": "_facetCalldata",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "_attesterData",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    }
];
