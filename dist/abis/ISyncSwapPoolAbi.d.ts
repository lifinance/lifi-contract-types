export declare const ISyncSwapPoolAbi: readonly [{
    readonly type: "function";
    readonly name: "swap";
    readonly inputs: readonly [{
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }, {
        readonly name: "sender";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "callback";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "callbackData";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [{
        readonly name: "tokenAmount";
        readonly type: "tuple";
        readonly internalType: "struct ISyncSwapPool.TokenAmount";
        readonly components: readonly [{
            readonly name: "token";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "amount";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }];
    }];
    readonly stateMutability: "nonpayable";
}];
