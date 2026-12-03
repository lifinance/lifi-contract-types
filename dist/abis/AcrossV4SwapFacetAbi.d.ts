export declare const AcrossV4SwapFacetAbi: readonly [{
    readonly type: "constructor";
    readonly inputs: readonly [{
        readonly name: "_spokePoolPeriphery";
        readonly type: "address";
        readonly internalType: "contract ISpokePoolPeriphery";
    }, {
        readonly name: "_spokePool";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_wrappedNative";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_sponsoredOftSrcPeriphery";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_sponsoredCctpSrcPeriphery";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_backendSigner";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "ACROSS_CHAIN_ID_SOLANA";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "MULTIPLIER_BASE";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "SPOKE_POOL";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "SPOKE_POOL_PERIPHERY";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "contract ISpokePoolPeriphery";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "SPONSORED_CCTP_SRC_PERIPHERY";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "SPONSORED_OFT_SRC_PERIPHERY";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "WRAPPED_NATIVE";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "startBridgeTokensViaAcrossV4Swap";
    readonly inputs: readonly [{
        readonly name: "_bridgeData";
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
        readonly name: "_acrossV4SwapFacetData";
        readonly type: "tuple";
        readonly internalType: "struct AcrossV4SwapFacet.AcrossV4SwapFacetData";
        readonly components: readonly [{
            readonly name: "swapApiTarget";
            readonly type: "uint8";
            readonly internalType: "enum AcrossV4SwapFacet.SwapApiTarget";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "signature";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "payable";
}, {
    readonly type: "function";
    readonly name: "swapAndStartBridgeTokensViaAcrossV4Swap";
    readonly inputs: readonly [{
        readonly name: "_bridgeData";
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
        readonly name: "_swapData";
        readonly type: "tuple[]";
        readonly internalType: "struct LibSwap.SwapData[]";
        readonly components: readonly [{
            readonly name: "callTo";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "approveTo";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "sendingAssetId";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "receivingAssetId";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "fromAmount";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "requiresDeposit";
            readonly type: "bool";
            readonly internalType: "bool";
        }];
    }, {
        readonly name: "_acrossV4SwapFacetData";
        readonly type: "tuple";
        readonly internalType: "struct AcrossV4SwapFacet.AcrossV4SwapFacetData";
        readonly components: readonly [{
            readonly name: "swapApiTarget";
            readonly type: "uint8";
            readonly internalType: "enum AcrossV4SwapFacet.SwapApiTarget";
        }, {
            readonly name: "callData";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }, {
            readonly name: "signature";
            readonly type: "bytes";
            readonly internalType: "bytes";
        }];
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "payable";
}, {
    readonly type: "event";
    readonly name: "AssetSwapped";
    readonly inputs: readonly [{
        readonly name: "transactionId";
        readonly type: "bytes32";
        readonly indexed: false;
        readonly internalType: "bytes32";
    }, {
        readonly name: "dex";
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
    }, {
        readonly name: "timestamp";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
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
    readonly type: "error";
    readonly name: "CannotBridgeToSameNetwork";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "ContractCallNotAllowed";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "CumulativeSlippageTooHigh";
    readonly inputs: readonly [{
        readonly name: "minAmount";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "receivedAmount";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
}, {
    readonly type: "error";
    readonly name: "InformationMismatch";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidAmount";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidCallData";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidConfig";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidContract";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidNonEVMReceiver";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidReceiver";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidSignature";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NoSwapDataProvided";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NoSwapFromZeroBalance";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NullAddrIsNotAValidSpender";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "ReentrancyError";
    readonly inputs: readonly [];
}];
