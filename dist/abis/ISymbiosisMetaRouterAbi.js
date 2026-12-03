"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ISymbiosisMetaRouterAbi = void 0;
exports.ISymbiosisMetaRouterAbi = [
    {
        "type": "function",
        "name": "metaRoute",
        "inputs": [
            {
                "name": "_metarouteTransaction",
                "type": "tuple",
                "internalType": "struct ISymbiosisMetaRouter.MetaRouteTransaction",
                "components": [
                    {
                        "name": "firstSwapCalldata",
                        "type": "bytes",
                        "internalType": "bytes"
                    },
                    {
                        "name": "secondSwapCalldata",
                        "type": "bytes",
                        "internalType": "bytes"
                    },
                    {
                        "name": "approvedTokens",
                        "type": "address[]",
                        "internalType": "address[]"
                    },
                    {
                        "name": "firstDexRouter",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "secondDexRouter",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "amount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "nativeIn",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "relayRecipient",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "otherSideCalldata",
                        "type": "bytes",
                        "internalType": "bytes"
                    }
                ]
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    }
];
