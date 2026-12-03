"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IGardenAbi = void 0;
exports.IGardenAbi = [
    {
        "type": "function",
        "name": "initiateOnBehalf",
        "inputs": [
            {
                "name": "initiator",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "redeemer",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "timelock",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "secretHash",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    }
];
