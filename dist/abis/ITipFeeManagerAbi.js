"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ITipFeeManagerAbi = void 0;
exports.ITipFeeManagerAbi = [
    {
        "type": "function",
        "name": "userTokens",
        "inputs": [
            {
                "name": "user",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    }
];
