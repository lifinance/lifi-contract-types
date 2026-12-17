export declare const ERC4626AdapterAbi: readonly [{
    readonly type: "function";
    readonly name: "deposit";
    readonly inputs: readonly [{
        readonly name: "_asset";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_underlying";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_assets";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "deposited";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "maxDepositableValue";
    readonly inputs: readonly [{
        readonly name: "_underlying";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_holder";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [{
        readonly name: "assets";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "maxWithdrawableValue";
    readonly inputs: readonly [{
        readonly name: "_underlying";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_holder";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [{
        readonly name: "assets";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "resolveAsset";
    readonly inputs: readonly [{
        readonly name: "_underlying";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [{
        readonly name: "asset";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "totalAssets";
    readonly inputs: readonly [{
        readonly name: "_underlying";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_holder";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [{
        readonly name: "assets";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "withdraw";
    readonly inputs: readonly [{
        readonly name: "_asset";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_underlying";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_assets";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "withdrawn";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "error";
    readonly name: "AssetResolutionFailed";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "DirectCallNotAllowed";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "SafeERC20FailedOperation";
    readonly inputs: readonly [{
        readonly name: "token";
        readonly type: "address";
        readonly internalType: "address";
    }];
}];
