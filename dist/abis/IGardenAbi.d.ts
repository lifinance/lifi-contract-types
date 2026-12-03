export declare const IGardenAbi: readonly [{
    readonly type: "function";
    readonly name: "initiateOnBehalf";
    readonly inputs: readonly [{
        readonly name: "initiator";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "redeemer";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "timelock";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "amount";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "secretHash";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "payable";
}];
