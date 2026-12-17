export declare const LiFiVaultWrapperFactoryAbi: readonly [{
    readonly type: "constructor";
    readonly inputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "acceptOwnership";
    readonly inputs: readonly [];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "allowedUnderlying";
    readonly inputs: readonly [{
        readonly name: "";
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
    readonly name: "approvedAdapter";
    readonly inputs: readonly [{
        readonly name: "";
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
    readonly name: "approvedIntegratorDeployer";
    readonly inputs: readonly [{
        readonly name: "";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "beacon";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "defaultIntegratorShareBps";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "deploy";
    readonly inputs: readonly [{
        readonly name: "_params";
        readonly type: "tuple";
        readonly internalType: "struct DeployParams";
        readonly components: readonly [{
            readonly name: "namespace";
            readonly type: "bytes32";
            readonly internalType: "bytes32";
        }, {
            readonly name: "vaultWrapperAdmin";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "adapter";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "underlying";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "nonce";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "fees";
            readonly type: "tuple";
            readonly internalType: "struct FeeConfig";
            readonly components: readonly [{
                readonly name: "rateBps";
                readonly type: "uint16[4]";
                readonly internalType: "uint16[4]";
            }];
        }, {
            readonly name: "integratorShareBps";
            readonly type: "uint16[4]";
            readonly internalType: "uint16[4]";
        }, {
            readonly name: "accessGate";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "receivers";
            readonly type: "tuple[]";
            readonly internalType: "struct FeeReceiver[]";
            readonly components: readonly [{
                readonly name: "wallet";
                readonly type: "address";
                readonly internalType: "address";
            }, {
                readonly name: "bps";
                readonly type: "uint16";
                readonly internalType: "uint16";
            }];
        }];
    }];
    readonly outputs: readonly [{
        readonly name: "instance";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "emergencyPauser";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "feeBounds";
    readonly inputs: readonly [{
        readonly name: "";
        readonly type: "uint8";
        readonly internalType: "enum FeeType";
    }];
    readonly outputs: readonly [{
        readonly name: "minBps";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }, {
        readonly name: "maxBps";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "globalPause";
    readonly inputs: readonly [];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "globalPaused";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "globalUnpause";
    readonly inputs: readonly [];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "initialize";
    readonly inputs: readonly [{
        readonly name: "_params";
        readonly type: "tuple";
        readonly internalType: "struct FactoryInitParams";
        readonly components: readonly [{
            readonly name: "beacon";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "owner";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "emergencyPauser";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "onboardingManager";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "lifiFeeRecipient";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "adapter";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "allowedUnderlyings";
            readonly type: "address[]";
            readonly internalType: "address[]";
        }, {
            readonly name: "feeBounds";
            readonly type: "tuple[4]";
            readonly internalType: "struct FeeBounds[4]";
            readonly components: readonly [{
                readonly name: "minBps";
                readonly type: "uint16";
                readonly internalType: "uint16";
            }, {
                readonly name: "maxBps";
                readonly type: "uint16";
                readonly internalType: "uint16";
            }];
        }, {
            readonly name: "defaultIntegratorShareBps";
            readonly type: "uint16";
            readonly internalType: "uint16";
        }];
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "isInstance";
    readonly inputs: readonly [{
        readonly name: "";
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
    readonly name: "lifiFeeRecipient";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "onboardingManager";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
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
    readonly name: "predictAddress";
    readonly inputs: readonly [{
        readonly name: "_namespace";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }, {
        readonly name: "_adapter";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_underlying";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_nonce";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "renounceOwnership";
    readonly inputs: readonly [];
    readonly outputs: readonly [];
    readonly stateMutability: "pure";
}, {
    readonly type: "function";
    readonly name: "setAdapterApproved";
    readonly inputs: readonly [{
        readonly name: "_adapter";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_approved";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setApprovedIntegratorDeployer";
    readonly inputs: readonly [{
        readonly name: "_namespace";
        readonly type: "bytes32";
        readonly internalType: "bytes32";
    }, {
        readonly name: "_deployer";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setDefaultSplit";
    readonly inputs: readonly [{
        readonly name: "_integratorBps";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setEmergencyPauser";
    readonly inputs: readonly [{
        readonly name: "_newPauser";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setFeeBounds";
    readonly inputs: readonly [{
        readonly name: "_feeType";
        readonly type: "uint8";
        readonly internalType: "enum FeeType";
    }, {
        readonly name: "_minBps";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }, {
        readonly name: "_maxBps";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setLifiFeeRecipient";
    readonly inputs: readonly [{
        readonly name: "_recipient";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setOnboardingManager";
    readonly inputs: readonly [{
        readonly name: "_newManager";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setUnderlyingAllowed";
    readonly inputs: readonly [{
        readonly name: "_underlying";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "_allowed";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "transferOwnership";
    readonly inputs: readonly [{
        readonly name: "newOwner";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "event";
    readonly name: "AdapterApprovedSet";
    readonly inputs: readonly [{
        readonly name: "adapter";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "approved";
        readonly type: "bool";
        readonly indexed: false;
        readonly internalType: "bool";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "DefaultSplitSet";
    readonly inputs: readonly [{
        readonly name: "integratorBps";
        readonly type: "uint16";
        readonly indexed: false;
        readonly internalType: "uint16";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "FeeBoundsSet";
    readonly inputs: readonly [{
        readonly name: "feeType";
        readonly type: "uint8";
        readonly indexed: true;
        readonly internalType: "enum FeeType";
    }, {
        readonly name: "minBps";
        readonly type: "uint16";
        readonly indexed: false;
        readonly internalType: "uint16";
    }, {
        readonly name: "maxBps";
        readonly type: "uint16";
        readonly indexed: false;
        readonly internalType: "uint16";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "GlobalPauseSet";
    readonly inputs: readonly [{
        readonly name: "paused";
        readonly type: "bool";
        readonly indexed: false;
        readonly internalType: "bool";
    }, {
        readonly name: "by";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "Initialized";
    readonly inputs: readonly [{
        readonly name: "version";
        readonly type: "uint64";
        readonly indexed: false;
        readonly internalType: "uint64";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "IntegratorDeployerSet";
    readonly inputs: readonly [{
        readonly name: "namespace";
        readonly type: "bytes32";
        readonly indexed: true;
        readonly internalType: "bytes32";
    }, {
        readonly name: "deployer";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "LifiFeeRecipientSet";
    readonly inputs: readonly [{
        readonly name: "recipient";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "OwnershipTransferStarted";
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
    readonly type: "event";
    readonly name: "RoleRotated";
    readonly inputs: readonly [{
        readonly name: "role";
        readonly type: "bytes32";
        readonly indexed: true;
        readonly internalType: "bytes32";
    }, {
        readonly name: "oldAddr";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }, {
        readonly name: "newAddr";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "UnderlyingAllowedSet";
    readonly inputs: readonly [{
        readonly name: "underlying";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "allowed";
        readonly type: "bool";
        readonly indexed: false;
        readonly internalType: "bool";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "WrapperDeployed";
    readonly inputs: readonly [{
        readonly name: "instance";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "namespace";
        readonly type: "bytes32";
        readonly indexed: true;
        readonly internalType: "bytes32";
    }, {
        readonly name: "underlying";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "adapter";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }, {
        readonly name: "asset";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }, {
        readonly name: "vaultWrapperAdmin";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }, {
        readonly name: "integratorShareBps";
        readonly type: "uint16[4]";
        readonly indexed: false;
        readonly internalType: "uint16[4]";
    }, {
        readonly name: "nonce";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "salt";
        readonly type: "bytes32";
        readonly indexed: false;
        readonly internalType: "bytes32";
    }];
    readonly anonymous: false;
}, {
    readonly type: "error";
    readonly name: "AdapterNotApproved";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "Create2EmptyBytecode";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "FailedDeployment";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "FeeRateAboveCap";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "FeeRateOutOfBounds";
    readonly inputs: readonly [{
        readonly name: "rateBps";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }, {
        readonly name: "minBps";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }, {
        readonly name: "maxBps";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
}, {
    readonly type: "error";
    readonly name: "InsufficientBalance";
    readonly inputs: readonly [{
        readonly name: "balance";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "needed";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
}, {
    readonly type: "error";
    readonly name: "IntegratorShareAboveDefault";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidContract";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidFeeBounds";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidInitialization";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InvalidSplit";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NotApprovedDeployer";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NotEmergencyPauser";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NotInitializing";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NotOnboardingManager";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "OwnableInvalidOwner";
    readonly inputs: readonly [{
        readonly name: "owner";
        readonly type: "address";
        readonly internalType: "address";
    }];
}, {
    readonly type: "error";
    readonly name: "OwnableUnauthorizedAccount";
    readonly inputs: readonly [{
        readonly name: "account";
        readonly type: "address";
        readonly internalType: "address";
    }];
}, {
    readonly type: "error";
    readonly name: "RenounceDisabled";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "UnderlyingNotAllowed";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "ZeroAddress";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "ZeroNamespace";
    readonly inputs: readonly [];
}];
