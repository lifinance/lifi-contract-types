export declare const AttestedBridgeFacetAbi: readonly [{
    readonly type: "function";
    readonly name: "isAttestableSelector";
    readonly inputs: readonly [{
        readonly name: "_selector";
        readonly type: "bytes4";
        readonly internalType: "bytes4";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "setAttestableSelector";
    readonly inputs: readonly [{
        readonly name: "_selector";
        readonly type: "bytes4";
        readonly internalType: "bytes4";
    }, {
        readonly name: "_enabled";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "startBridgeAttested";
    readonly inputs: readonly [{
        readonly name: "_facetCalldata";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }, {
        readonly name: "_attesterData";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "payable";
}, {
    readonly type: "event";
    readonly name: "AttestableSelectorSet";
    readonly inputs: readonly [{
        readonly name: "selector";
        readonly type: "bytes4";
        readonly indexed: true;
        readonly internalType: "bytes4";
    }, {
        readonly name: "enabled";
        readonly type: "bool";
        readonly indexed: false;
        readonly internalType: "bool";
    }];
    readonly anonymous: false;
}, {
    readonly type: "error";
    readonly name: "AttesterNotRegistered";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "FunctionDoesNotExist";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "GatewaySelectorNotAttestable";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidCallData";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "OnlyContractOwner";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "SelectorNotAttestable";
    readonly inputs: readonly [];
}];
