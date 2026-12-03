export declare const ISymbiosisMetaRouterAbi: readonly [{
    readonly type: "function";
    readonly name: "metaRoute";
    readonly inputs: readonly [{
        readonly name: "_metarouteTransaction";
        readonly type: "tuple";
        readonly internalType: "struct ISymbiosisMetaRouter.MetaRouteTransaction";
        readonly components: readonly [{
            readonly name: "firstSwapCalldata";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "secondSwapCalldata";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "approvedTokens";
            readonly type: "address[]";
            readonly internalType: "address[]";
        }, {
            readonly name: "firstDexRouter";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "secondDexRouter";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "amount";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "nativeIn";
            readonly type: "bool";
            readonly internalType: "bool";
        }, {
            readonly name: "relayRecipient";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "otherSideCalldata";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "payable";
}];
