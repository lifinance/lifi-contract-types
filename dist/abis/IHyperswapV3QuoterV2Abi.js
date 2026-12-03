"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IHyperswapV3QuoterV2Abi = void 0;
exports.IHyperswapV3QuoterV2Abi = [
    {
        "type": "function",
        "name": "quoteExactInputSingle",
        "inputs": [
            {
                "name": "params",
                "type": "tuple",
                "internalType": "struct IHyperswapV3QuoterV2.QuoteExactInputSingleParams",
                "components": [
                    {
                        "name": "tokenIn",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "tokenOut",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "amountIn",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "fee",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "sqrtPriceLimitX96",
                        "type": "uint160",
                        "internalType": "uint160"
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "amountOut",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "sqrtPriceX96After",
                "type": "uint160",
                "internalType": "uint160"
            },
            {
                "name": "initializedTicksCrossed",
                "type": "uint32",
                "internalType": "uint32"
            },
            {
                "name": "gasEstimate",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    }
];
