"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IAlgebraFactoryAbi = void 0;
exports.IAlgebraFactoryAbi = [
    {
        "type": "function",
        "name": "createPool",
        "inputs": [
            {
                "name": "tokenA",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenB",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "pool",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "nonpayable"
    }
];
