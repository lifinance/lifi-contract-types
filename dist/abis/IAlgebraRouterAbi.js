"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IAlgebraRouterAbi = void 0;
exports.IAlgebraRouterAbi = [
    {
        "type": "function",
        "name": "poolByPair",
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
        "stateMutability": "view"
    }
];
