"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IHyperswapV3FactoryAbi = void 0;
exports.IHyperswapV3FactoryAbi = [
    {
        "type": "function",
        "name": "getPool",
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
            },
            {
                "name": "fee",
                "type": "uint24",
                "internalType": "uint24"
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
