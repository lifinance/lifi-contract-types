"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IERC20ProxyAbi = void 0;
exports.IERC20ProxyAbi = [
    {
        "type": "function",
        "name": "transferFrom",
        "inputs": [
            {
                "name": "tokenAddress",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "from",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    }
];
