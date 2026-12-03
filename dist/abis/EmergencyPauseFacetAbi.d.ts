export declare const EmergencyPauseFacetAbi: readonly [{
    readonly type: "constructor";
    readonly inputs: readonly [{
        readonly name: "_pauserWallet";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "fallback";
    readonly stateMutability: "payable";
}, {
    readonly type: "receive";
    readonly stateMutability: "payable";
}, {
    readonly type: "function";
    readonly name: "pauseDiamond";
    readonly inputs: readonly [];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "pauserWallet";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "removeFacet";
    readonly inputs: readonly [{
        readonly name: "_facetAddress";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "unpauseDiamond";
    readonly inputs: readonly [{
        readonly name: "_blacklist";
        readonly type: "address[]";
        readonly internalType: "address[]";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "event";
    readonly name: "DiamondCut";
    readonly inputs: readonly [{
        readonly name: "_diamondCut";
        readonly type: "tuple[]";
        readonly indexed: false;
        readonly internalType: "struct LibDiamond.FacetCut[]";
        readonly components: readonly [{
            readonly name: "facetAddress";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "action";
            readonly type: "uint8";
            readonly internalType: "enum LibDiamond.FacetCutAction";
        }, {
            readonly name: "functionSelectors";
            readonly type: "bytes4[]";
            readonly internalType: "bytes4[]";
        }];
    }, {
        readonly name: "_init";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }, {
        readonly name: "_calldata";
        readonly type: "bytes";
        readonly indexed: false;
        readonly internalType: "bytes";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "EmergencyFacetRemoved";
    readonly inputs: readonly [{
        readonly name: "facetAddress";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "msgSender";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "EmergencyPaused";
    readonly inputs: readonly [{
        readonly name: "msgSender";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "EmergencyUnpaused";
    readonly inputs: readonly [{
        readonly name: "msgSender";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "error";
    readonly name: "CalldataEmptyButInitNotZero";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "DiamondIsPaused";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "FacetAddressIsNotZero";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "FacetAddressIsZero";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "FacetContainsNoCode";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "FacetIsNotRegistered";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "FunctionAlreadyExists";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "FunctionDoesNotExist";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "FunctionIsImmutable";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "IncorrectFacetCutAction";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InitReverted";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InitZeroButCalldataNotEmpty";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidCallData";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NoFacetToPause";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NoSelectorsInFace";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "OnlyContractOwner";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "UnAuthorized";
    readonly inputs: readonly [];
}];
