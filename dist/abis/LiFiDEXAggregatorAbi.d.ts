export declare const LiFiDEXAggregatorAbi: readonly [{
    readonly type: "constructor";
    readonly inputs: readonly [{
        readonly name: "_bentoBox";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "priviledgedUserList";
        readonly type: "address[]";
        readonly internalType: "address[]";
    }, {
        readonly name: "_owner";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "receive";
    readonly stateMutability: "payable";
}, {
    readonly type: "function";
    readonly name: "BENTO_BOX";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "contract IBentoBoxMinimal";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "agniSwapCallback";
    readonly inputs: readonly [{
        readonly name: "amount0Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "amount1Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "algebraSwapCallback";
    readonly inputs: readonly [{
        readonly name: "amount0Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "amount1Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "cancelOwnershipTransfer";
    readonly inputs: readonly [];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "confirmOwnershipTransfer";
    readonly inputs: readonly [];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "dragonswapV2SwapCallback";
    readonly inputs: readonly [{
        readonly name: "amount0Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "amount1Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "enosysdexV3SwapCallback";
    readonly inputs: readonly [{
        readonly name: "amount0Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "amount1Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "fusionXV3SwapCallback";
    readonly inputs: readonly [{
        readonly name: "amount0Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "amount1Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "hyperswapV3SwapCallback";
    readonly inputs: readonly [{
        readonly name: "amount0Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "amount1Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "laminarV3SwapCallback";
    readonly inputs: readonly [{
        readonly name: "amount0Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "amount1Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "owner";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "pancakeV3SwapCallback";
    readonly inputs: readonly [{
        readonly name: "amount0Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "amount1Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "pause";
    readonly inputs: readonly [];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "pendingOwner";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "priviledgedUsers";
    readonly inputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "processRoute";
    readonly inputs: readonly [{
        readonly name: "tokenIn";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "amountIn";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "tokenOut";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "amountOutMin";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "to";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "route";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [{
        readonly name: "amountOut";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "payable";
}, {
    readonly type: "function";
    readonly name: "rabbitSwapV3SwapCallback";
    readonly inputs: readonly [{
        readonly name: "amount0Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "amount1Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "ramsesV2SwapCallback";
    readonly inputs: readonly [{
        readonly name: "amount0Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "amount1Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "resume";
    readonly inputs: readonly [];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setPriviledge";
    readonly inputs: readonly [{
        readonly name: "user";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "priviledge";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "supV3SwapCallback";
    readonly inputs: readonly [{
        readonly name: "amount0Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "amount1Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "swapX2YCallback";
    readonly inputs: readonly [{
        readonly name: "amountX";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "swapY2XCallback";
    readonly inputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "amountY";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "transferOwnership";
    readonly inputs: readonly [{
        readonly name: "_newOwner";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "transferValueAndprocessRoute";
    readonly inputs: readonly [{
        readonly name: "transferValueTo";
        readonly type: "address";
        readonly internalType: "address payable";
    }, {
        readonly name: "amountValueTransfer";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "tokenIn";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "amountIn";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "tokenOut";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "amountOutMin";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "to";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "route";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [{
        readonly name: "amountOut";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "payable";
}, {
    readonly type: "function";
    readonly name: "uniswapV3SwapCallback";
    readonly inputs: readonly [{
        readonly name: "amount0Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "amount1Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "vvsV3SwapCallback";
    readonly inputs: readonly [{
        readonly name: "amount0Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "amount1Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "withdrawToken";
    readonly inputs: readonly [{
        readonly name: "assetId";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "receiver";
        readonly type: "address";
        readonly internalType: "address payable";
    }, {
        readonly name: "amount";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "xeiV3SwapCallback";
    readonly inputs: readonly [{
        readonly name: "amount0Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "amount1Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "xswapCallback";
    readonly inputs: readonly [{
        readonly name: "amount0Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "amount1Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "zebraV3SwapCallback";
    readonly inputs: readonly [{
        readonly name: "amount0Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "amount1Delta";
        readonly type: "int256";
        readonly internalType: "int256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "event";
    readonly name: "OwnershipTransferRequested";
    readonly inputs: readonly [{
        readonly name: "_from";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "_to";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "OwnershipTransferred";
    readonly inputs: readonly [{
        readonly name: "previousOwner";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "newOwner";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "Route";
    readonly inputs: readonly [{
        readonly name: "from";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "to";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }, {
        readonly name: "tokenIn";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "tokenOut";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "amountIn";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "amountOutMin";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "amountOut";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "TokensWithdrawn";
    readonly inputs: readonly [{
        readonly name: "assetId";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }, {
        readonly name: "receiver";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address payable";
    }, {
        readonly name: "amount";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "error";
    readonly name: "AlgebraSwapUnexpected";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "CallerNotOwnerOrPriviledged";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "ExternalCallFailed";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidCallData";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidConfig";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidReceiver";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "IzumiV3SwapCallbackNotPositiveAmount";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "IzumiV3SwapCallbackUnknownSource";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "IzumiV3SwapUnexpected";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "MinimalInputBalanceViolation";
    readonly inputs: readonly [{
        readonly name: "available";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "required";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
}, {
    readonly type: "error";
    readonly name: "MinimalOutputBalanceViolation";
    readonly inputs: readonly [{
        readonly name: "amountOut";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
}, {
    readonly type: "error";
    readonly name: "NewOwnerMustNotBeSelf";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NoNullOwner";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NoPendingOwnershipTransfer";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NotPendingOwner";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NullAddrIsNotAnERC20Token";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "RouteProcessorLocked";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "RouteProcessorPaused";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "UnAuthorized";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "UniswapV3SwapCallbackNotPositiveAmount";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "UniswapV3SwapCallbackUnknownSource";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "UniswapV3SwapUnexpected";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "UnknownCommandCode";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "UnknownPoolType";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "WrongPoolReserves";
    readonly inputs: readonly [];
}];
