export declare const AcrossFacetPackedV4Abi: readonly [{
    readonly type: "constructor";
    readonly inputs: readonly [{
        readonly name: "_spokePool";
        readonly type: "address";
        readonly internalType: "contract IAcrossSpokePoolV4";
    }, {
        readonly name: "_wrappedNative";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }, {
        readonly name: "_owner";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "SPOKEPOOL";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "contract IAcrossSpokePoolV4";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "WRAPPED_NATIVE";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "cancelOwnershipTransfer";
    readonly inputs: readonly [];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "confirmOwnershipTransfer";
    readonly inputs: readonly [];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "decode_startBridgeTokensViaAcrossV4ERC20Packed";
    readonly inputs: readonly [{
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [{
        readonly name: "bridgeData";
        readonly type: "tuple";
        readonly internalType: "struct ILiFi.BridgeData";
        readonly components: readonly [{
            readonly name: "transactionId";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "bridge";
            readonly type: "string";
            readonly internalType: "string";
        }, {
            readonly name: "integrator";
            readonly type: "string";
            readonly internalType: "string";
        }, {
            readonly name: "referrer";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "sendingAssetId";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "receiver";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "minAmount";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "destinationChainId";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "hasSourceSwaps";
            readonly type: "bool";
            readonly internalType: "bool";
        }, {
            readonly name: "hasDestinationCall";
            readonly type: "bool";
            readonly internalType: "bool";
        }];
    }, {
        readonly name: "acrossData";
        readonly type: "tuple";
        readonly internalType: "struct AcrossFacetV4.AcrossV4Data";
        readonly components: readonly [{
            readonly name: "receiverAddress";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "refundAddress";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "sendingAssetId";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "receivingAssetId";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "outputAmount";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "outputAmountMultiplier";
            readonly type: "uint128";
            readonly internalType: "uint128";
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
    }];
    readonly stateMutability: "pure";
}, {
    readonly type: "function";
    readonly name: "decode_startBridgeTokensViaAcrossV4NativePacked";
    readonly inputs: readonly [{
        readonly name: "data";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly outputs: readonly [{
        readonly name: "bridgeData";
        readonly type: "tuple";
        readonly internalType: "struct ILiFi.BridgeData";
        readonly components: readonly [{
            readonly name: "transactionId";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "bridge";
            readonly type: "string";
            readonly internalType: "string";
        }, {
            readonly name: "integrator";
            readonly type: "string";
            readonly internalType: "string";
        }, {
            readonly name: "referrer";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "sendingAssetId";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "receiver";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "minAmount";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "destinationChainId";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "hasSourceSwaps";
            readonly type: "bool";
            readonly internalType: "bool";
        }, {
            readonly name: "hasDestinationCall";
            readonly type: "bool";
            readonly internalType: "bool";
        }];
    }, {
        readonly name: "acrossData";
        readonly type: "tuple";
        readonly internalType: "struct AcrossFacetV4.AcrossV4Data";
        readonly components: readonly [{
            readonly name: "receiverAddress";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "refundAddress";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "sendingAssetId";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "receivingAssetId";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "outputAmount";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "outputAmountMultiplier";
            readonly type: "uint128";
            readonly internalType: "uint128";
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
    }];
    readonly stateMutability: "pure";
}, {
    readonly type: "function";
    readonly name: "encode_startBridgeTokensViaAcrossV4ERC20Packed";
    readonly inputs: readonly [{
        readonly name: "_parameters";
        readonly type: "tuple";
        readonly internalType: "struct AcrossFacetPackedV4.PackedParameters";
        readonly components: readonly [{
            readonly name: "transactionId";
            readonly type: "bytes8";
            readonly internalType: "bytes8";
        }, {
            readonly name: "receiver";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "depositor";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "destinationChainId";
            readonly type: "uint64";
            readonly internalType: "uint64";
        }, {
            readonly name: "receivingAssetId";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "outputAmount";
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
    }, {
        readonly name: "sendingAssetId";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }, {
        readonly name: "inputAmount";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly stateMutability: "pure";
}, {
    readonly type: "function";
    readonly name: "encode_startBridgeTokensViaAcrossV4NativePacked";
    readonly inputs: readonly [{
        readonly name: "_parameters";
        readonly type: "tuple";
        readonly internalType: "struct AcrossFacetPackedV4.PackedParameters";
        readonly components: readonly [{
            readonly name: "transactionId";
            readonly type: "bytes8";
            readonly internalType: "bytes8";
        }, {
            readonly name: "receiver";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "depositor";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "destinationChainId";
            readonly type: "uint64";
            readonly internalType: "uint64";
        }, {
            readonly name: "receivingAssetId";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "outputAmount";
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
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }];
    readonly stateMutability: "pure";
}, {
    readonly type: "function";
    readonly name: "executeCallAndWithdraw";
    readonly inputs: readonly [{
        readonly name: "_callTo";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_callData";
        readonly type: "bytes";
        readonly internalType: "bytes";
    }, {
        readonly name: "_assetAddress";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_to";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_amount";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "owner";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "pendingOwner";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "setApprovalForBridge";
    readonly inputs: readonly [{
        readonly name: "tokensToApprove";
        readonly type: "address[]";
        readonly internalType: "address[]";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "startBridgeTokensViaAcrossV4ERC20Min";
    readonly inputs: readonly [{
        readonly name: "_parameters";
        readonly type: "tuple";
        readonly internalType: "struct AcrossFacetPackedV4.PackedParameters";
        readonly components: readonly [{
            readonly name: "transactionId";
            readonly type: "bytes8";
            readonly internalType: "bytes8";
        }, {
            readonly name: "receiver";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "depositor";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "destinationChainId";
            readonly type: "uint64";
            readonly internalType: "uint64";
        }, {
            readonly name: "receivingAssetId";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "outputAmount";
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
    }, {
        readonly name: "sendingAssetId";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }, {
        readonly name: "inputAmount";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "startBridgeTokensViaAcrossV4ERC20Packed";
    readonly inputs: readonly [];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "startBridgeTokensViaAcrossV4NativeMin";
    readonly inputs: readonly [{
        readonly name: "_parameters";
        readonly type: "tuple";
        readonly internalType: "struct AcrossFacetPackedV4.PackedParameters";
        readonly components: readonly [{
            readonly name: "transactionId";
            readonly type: "bytes8";
            readonly internalType: "bytes8";
        }, {
            readonly name: "receiver";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "depositor";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "destinationChainId";
            readonly type: "uint64";
            readonly internalType: "uint64";
        }, {
            readonly name: "receivingAssetId";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "outputAmount";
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
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "payable";
}, {
    readonly type: "function";
    readonly name: "startBridgeTokensViaAcrossV4NativePacked";
    readonly inputs: readonly [];
    readonly outputs: readonly [];
    readonly stateMutability: "payable";
}, {
    readonly type: "function";
    readonly name: "transferOwnership";
    readonly inputs: readonly [{
        readonly name: "_newOwner";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "event";
    readonly name: "BridgeToNonEVMChain";
    readonly inputs: readonly [{
        readonly name: "transactionId";
        readonly type: "bytes32";
        readonly indexed: true;
        readonly internalType: "bytes32";
    }, {
        readonly name: "destinationChainId";
        readonly type: "uint256";
        readonly indexed: true;
        readonly internalType: "uint256";
    }, {
        readonly name: "receiver";
        readonly type: "bytes";
        readonly indexed: false;
        readonly internalType: "bytes";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "BridgeToNonEVMChainBytes32";
    readonly inputs: readonly [{
        readonly name: "transactionId";
        readonly type: "bytes32";
        readonly indexed: true;
        readonly internalType: "bytes32";
    }, {
        readonly name: "destinationChainId";
        readonly type: "uint256";
        readonly indexed: true;
        readonly internalType: "uint256";
    }, {
        readonly name: "receiver";
        readonly type: "bytes32";
        readonly indexed: false;
        readonly internalType: "bytes32";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "CallExecutedAndFundsWithdrawn";
    readonly inputs: readonly [];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "LiFiAcrossTransfer";
    readonly inputs: readonly [{
        readonly name: "_transactionId";
        readonly type: "bytes8";
        readonly indexed: false;
        readonly internalType: "bytes8";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "LiFiGenericSwapCompleted";
    readonly inputs: readonly [{
        readonly name: "transactionId";
        readonly type: "bytes32";
        readonly indexed: true;
        readonly internalType: "bytes32";
    }, {
        readonly name: "integrator";
        readonly type: "string";
        readonly indexed: false;
        readonly internalType: "string";
    }, {
        readonly name: "referrer";
        readonly type: "string";
        readonly indexed: false;
        readonly internalType: "string";
    }, {
        readonly name: "receiver";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }, {
        readonly name: "fromAssetId";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }, {
        readonly name: "toAssetId";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }, {
        readonly name: "fromAmount";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "toAmount";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "LiFiSwappedGeneric";
    readonly inputs: readonly [{
        readonly name: "transactionId";
        readonly type: "bytes32";
        readonly indexed: true;
        readonly internalType: "bytes32";
    }, {
        readonly name: "integrator";
        readonly type: "string";
        readonly indexed: false;
        readonly internalType: "string";
    }, {
        readonly name: "referrer";
        readonly type: "string";
        readonly indexed: false;
        readonly internalType: "string";
    }, {
        readonly name: "fromAssetId";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }, {
        readonly name: "toAssetId";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }, {
        readonly name: "fromAmount";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "toAmount";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "LiFiTransferCompleted";
    readonly inputs: readonly [{
        readonly name: "transactionId";
        readonly type: "bytes32";
        readonly indexed: true;
        readonly internalType: "bytes32";
    }, {
        readonly name: "receivingAssetId";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }, {
        readonly name: "receiver";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }, {
        readonly name: "amount";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "timestamp";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "LiFiTransferRecovered";
    readonly inputs: readonly [{
        readonly name: "transactionId";
        readonly type: "bytes32";
        readonly indexed: true;
        readonly internalType: "bytes32";
    }, {
        readonly name: "receivingAssetId";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }, {
        readonly name: "receiver";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }, {
        readonly name: "amount";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "timestamp";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "LiFiTransferStarted";
    readonly inputs: readonly [{
        readonly name: "bridgeData";
        readonly type: "tuple";
        readonly indexed: false;
        readonly internalType: "struct ILiFi.BridgeData";
        readonly components: readonly [{
            readonly name: "transactionId";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "bridge";
            readonly type: "string";
            readonly internalType: "string";
        }, {
            readonly name: "integrator";
            readonly type: "string";
            readonly internalType: "string";
        }, {
            readonly name: "referrer";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "sendingAssetId";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "receiver";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "minAmount";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "destinationChainId";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "hasSourceSwaps";
            readonly type: "bool";
            readonly internalType: "bool";
        }, {
            readonly name: "hasDestinationCall";
            readonly type: "bool";
            readonly internalType: "bool";
        }];
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "OwnershipTransferRequested";
    readonly inputs: readonly [{
        readonly name: "_from";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "_to";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "OwnershipTransferred";
    readonly inputs: readonly [{
        readonly name: "previousOwner";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "newOwner";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "error";
    readonly name: "InvalidCalldataLength";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidConfig";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidInputAmount";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidReceiver";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NewOwnerMustNotBeSelf";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NoNullOwner";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NoPendingOwnershipTransfer";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NotPendingOwner";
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
    readonly name: "UnAuthorized";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "WithdrawFailed";
    readonly inputs: readonly [];
}];
