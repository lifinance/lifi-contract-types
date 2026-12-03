"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IVelodromeV2RouterAbi = void 0;
exports.IVelodromeV2RouterAbi = [
    {
        "type": "function",
        "name": "getAmountsOut",
        "inputs": [
            {
                "name": "amountIn",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "routes",
                "type": "tuple[]",
                "internalType": "struct IVelodromeV2Router.Route[]",
                "components": [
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
                        "name": "stable",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "factory",
                        "type": "address",
                        "internalType": "address"
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "amounts",
                "type": "uint256[]",
                "internalType": "uint256[]"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "poolFor",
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
                "name": "stable",
                "type": "bool",
                "internalType": "bool"
            },
            {
                "name": "_factory",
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
