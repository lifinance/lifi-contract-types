export declare const PatcherAbi: readonly [{
    readonly type: "function";
    readonly name: "depositAndExecuteWithDynamicPatches";
    readonly inputs: readonly [{
        readonly name: "tokenAddress";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "valueSource";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "valueGetter";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }, {
        readonly name: "finalTarget";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "value";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }, {
        readonly name: "offsets";
        readonly type: "uint256[]";
        readonly internalType: "uint256[]";
    }, {
        readonly name: "delegateCall";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly outputs: readonly [{
        readonly name: "success";
        readonly type: "bool";
        readonly internalType: "bool";
    }, {
        readonly name: "returnData";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly stateMutability: "payable";
}, {
    readonly type: "function";
    readonly name: "depositAndExecuteWithMultiplePatches";
    readonly inputs: readonly [{
        readonly name: "tokenAddress";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "valueSources";
        readonly type: "address[]";
        readonly internalType: "address[]";
    }, {
        readonly name: "valueGetters";
        readonly type: "bytes[]";
        readonly internalType: "bytes[]";
    }, {
        readonly name: "finalTarget";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "value";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }, {
        readonly name: "offsetGroups";
        readonly type: "uint256[][]";
        readonly internalType: "uint256[][]";
    }, {
        readonly name: "delegateCall";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly outputs: readonly [{
        readonly name: "success";
        readonly type: "bool";
        readonly internalType: "bool";
    }, {
        readonly name: "returnData";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly stateMutability: "payable";
}, {
    readonly type: "function";
    readonly name: "executeWithDynamicPatches";
    readonly inputs: readonly [{
        readonly name: "valueSource";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "valueGetter";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }, {
        readonly name: "finalTarget";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "value";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }, {
        readonly name: "offsets";
        readonly type: "uint256[]";
        readonly internalType: "uint256[]";
    }, {
        readonly name: "delegateCall";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly outputs: readonly [{
        readonly name: "success";
        readonly type: "bool";
        readonly internalType: "bool";
    }, {
        readonly name: "returnData";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly stateMutability: "payable";
}, {
    readonly type: "function";
    readonly name: "executeWithMultiplePatches";
    readonly inputs: readonly [{
        readonly name: "valueSources";
        readonly type: "address[]";
        readonly internalType: "address[]";
    }, {
        readonly name: "valueGetters";
        readonly type: "bytes[]";
        readonly internalType: "bytes[]";
    }, {
        readonly name: "finalTarget";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "value";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }, {
        readonly name: "offsetGroups";
        readonly type: "uint256[][]";
        readonly internalType: "uint256[][]";
    }, {
        readonly name: "delegateCall";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly outputs: readonly [{
        readonly name: "success";
        readonly type: "bool";
        readonly internalType: "bool";
    }, {
        readonly name: "returnData";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly stateMutability: "payable";
}, {
    readonly type: "event";
    readonly name: "PatchExecuted";
    readonly inputs: readonly [{
        readonly name: "caller";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "finalTarget";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "value";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "success";
        readonly type: "bool";
        readonly indexed: false;
        readonly internalType: "bool";
    }, {
        readonly name: "returnDataLength";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "TokensDeposited";
    readonly inputs: readonly [{
        readonly name: "caller";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "tokenAddress";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "amount";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "finalTarget";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "error";
    readonly name: "CallExecutionFailed";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "FailedToGetDynamicValue";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidPatchOffset";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidReceiver";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidReturnDataLength";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "MismatchedArrayLengths";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NullAddrIsNotAValidSpender";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NullAddrIsNotAnERC20Token";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "ZeroAddress";
    readonly inputs: readonly [];
}];
