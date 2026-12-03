export declare const IAcrossSpokePoolV4Abi: readonly [{
    readonly type: "function";
    readonly name: "deposit";
    readonly inputs: readonly [{
        readonly name: "depositor";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }, {
        readonly name: "recipient";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }, {
        readonly name: "inputToken";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }, {
        readonly name: "outputToken";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }, {
        readonly name: "inputAmount";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "outputAmount";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "destinationChainId";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "exclusiveRelayer";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }, {
        readonly name: "quoteTimestamp";
        readonly type: "uint32";
        readonly internalType: "uint32";
    }, {
        readonly name: "fillDeadline";
        readonly type: "uint32";
        readonly internalType: "uint32";
    }, {
        readonly name: "exclusivityParameter";
        readonly type: "uint32";
        readonly internalType: "uint32";
    }, {
        readonly name: "message";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "payable";
}];
