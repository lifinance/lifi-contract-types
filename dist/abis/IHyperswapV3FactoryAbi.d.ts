export declare const IHyperswapV3FactoryAbi: readonly [{
    readonly type: "function";
    readonly name: "getPool";
    readonly inputs: readonly [{
        readonly name: "tokenA";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "tokenB";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "fee";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }];
    readonly outputs: readonly [{
        readonly name: "pool";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}];
