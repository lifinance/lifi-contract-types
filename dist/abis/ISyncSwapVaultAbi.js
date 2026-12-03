"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ISyncSwapVaultAbi = void 0;
exports.ISyncSwapVaultAbi = [
    {
        "type": "function",
        "name": "deposit",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "payable"
    }
];
