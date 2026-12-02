"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ICurveLegacyAbi = void 0;
exports.ICurveLegacyAbi = [
    {
        "type": "function",
        "name": "exchange",
        "inputs": [
            {
                "name": "i",
                "type": "int128",
                "internalType": "int128"
            },
            {
                "name": "j",
                "type": "int128",
                "internalType": "int128"
            },
            {
                "name": "dx",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "min_dy",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    }
];
