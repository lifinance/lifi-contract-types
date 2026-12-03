export declare const LibAccessAbi: readonly [{
    readonly type: "event";
    readonly name: "AccessGranted";
    readonly inputs: readonly [{
        readonly name: "account";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "method";
        readonly type: "bytes4";
        readonly indexed: true;
        readonly internalType: "bytes4";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "AccessRevoked";
    readonly inputs: readonly [{
        readonly name: "account";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "method";
        readonly type: "bytes4";
        readonly indexed: true;
        readonly internalType: "bytes4";
    }];
    readonly anonymous: false;
}];
