export declare const IVelodromeV2RouterAbi: readonly [{
    readonly type: "function";
    readonly name: "getAmountsOut";
    readonly inputs: readonly [{
        readonly name: "amountIn";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "routes";
        readonly type: "tuple[]";
        readonly internalType: "struct IVelodromeV2Router.Route[]";
        readonly components: readonly [{
            readonly name: "from";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "to";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "stable";
            readonly type: "bool";
            readonly internalType: "bool";
        }, {
            readonly name: "factory";
            readonly type: "address";
            readonly internalType: "address";
        }];
    }];
    readonly outputs: readonly [{
        readonly name: "amounts";
        readonly type: "uint256[]";
        readonly internalType: "uint256[]";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "poolFor";
    readonly inputs: readonly [{
        readonly name: "tokenA";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "tokenB";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "stable";
        readonly type: "bool";
        readonly internalType: "bool";
    }, {
        readonly name: "_factory";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [{
        readonly name: "pool";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}];
