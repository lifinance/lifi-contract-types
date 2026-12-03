"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IVelodromeV2PoolFactoryAbi = void 0;
exports.IVelodromeV2PoolFactoryAbi = [
    {
        "type": "function",
        "name": "getFee",
        "inputs": [
            {
                "name": "_pool",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "_stable",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    }
];
