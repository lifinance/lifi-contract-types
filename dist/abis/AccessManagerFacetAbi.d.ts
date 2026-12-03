export declare const AccessManagerFacetAbi: readonly [{
    readonly type: "function";
    readonly name: "addressCanExecuteMethod";
    readonly inputs: readonly [{
        readonly name: "_selector";
        readonly type: "bytes4";
        readonly internalType: "bytes4";
    }, {
        readonly name: "_executor";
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
    readonly name: "setCanExecute";
    readonly inputs: readonly [{
        readonly name: "_selector";
        readonly type: "bytes4";
        readonly internalType: "bytes4";
    }, {
        readonly name: "_executor";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_canExecute";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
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
}, {
    readonly type: "event";
    readonly name: "ExecutionAllowed";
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
    readonly name: "ExecutionDenied";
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
    readonly type: "error";
    readonly name: "CannotAuthoriseSelf";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "OnlyContractOwner";
    readonly inputs: readonly [];
}];
