export declare const IThorSwapAbi: readonly [{
    readonly type: "function";
    readonly name: "depositWithExpiry";
    readonly inputs: readonly [{
        readonly name: "vault";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "asset";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "amount";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "memo";
        readonly type: "string";
        readonly internalType: "string";
    }, {
        readonly name: "expiration";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "payable";
}];
