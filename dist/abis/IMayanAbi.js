"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IMayanAbi = void 0;
exports.IMayanAbi = [
    {
        "type": "function",
        "name": "forwardERC20",
        "inputs": [
            {
                "name": "tokenIn",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amountIn",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "permitParams",
                "type": "tuple",
                "internalType": "struct IMayan.PermitParams",
                "components": [
                    {
                        "name": "value",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "deadline",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "v",
                        "type": "uint8",
                        "internalType": "uint8"
                    },
                    {
                        "name": "r",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "s",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    }
                ]
            },
            {
                "name": "mayanProtocol",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "protocolData",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "forwardEth",
        "inputs": [
            {
                "name": "mayanProtocol",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "protocolData",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "swapAndForwardEth",
        "inputs": [
            {
                "name": "amountIn",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "swapProtocol",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "swapData",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "middleToken",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "minMiddleAmount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "mayanProtocol",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "mayanData",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    }
];
