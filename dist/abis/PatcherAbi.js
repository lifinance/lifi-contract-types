"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PatcherAbi = void 0;
exports.PatcherAbi = [
    {
        "type": "function",
        "name": "depositAndExecuteWithDynamicPatches",
        "inputs": [
            {
                "name": "tokenAddress",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "valueSource",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "valueGetter",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "finalTarget",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "value",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "offsets",
                "type": "uint256[]",
                "internalType": "uint256[]"
            },
            {
                "name": "delegateCall",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [
            {
                "name": "success",
                "type": "bool",
                "internalType": "bool"
            },
            {
                "name": "returnData",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "depositAndExecuteWithMultiplePatches",
        "inputs": [
            {
                "name": "tokenAddress",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "valueSources",
                "type": "address[]",
                "internalType": "address[]"
            },
            {
                "name": "valueGetters",
                "type": "bytes[]",
                "internalType": "bytes[]"
            },
            {
                "name": "finalTarget",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "value",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "offsetGroups",
                "type": "uint256[][]",
                "internalType": "uint256[][]"
            },
            {
                "name": "delegateCall",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [
            {
                "name": "success",
                "type": "bool",
                "internalType": "bool"
            },
            {
                "name": "returnData",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "executeWithDynamicPatches",
        "inputs": [
            {
                "name": "valueSource",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "valueGetter",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "finalTarget",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "value",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "offsets",
                "type": "uint256[]",
                "internalType": "uint256[]"
            },
            {
                "name": "delegateCall",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [
            {
                "name": "success",
                "type": "bool",
                "internalType": "bool"
            },
            {
                "name": "returnData",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "executeWithMultiplePatches",
        "inputs": [
            {
                "name": "valueSources",
                "type": "address[]",
                "internalType": "address[]"
            },
            {
                "name": "valueGetters",
                "type": "bytes[]",
                "internalType": "bytes[]"
            },
            {
                "name": "finalTarget",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "value",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "offsetGroups",
                "type": "uint256[][]",
                "internalType": "uint256[][]"
            },
            {
                "name": "delegateCall",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [
            {
                "name": "success",
                "type": "bool",
                "internalType": "bool"
            },
            {
                "name": "returnData",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "stateMutability": "payable"
    },
    {
        "type": "event",
        "name": "PatchExecuted",
        "inputs": [
            {
                "name": "caller",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "finalTarget",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "value",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "success",
                "type": "bool",
                "indexed": false,
                "internalType": "bool"
            },
            {
                "name": "returnDataLength",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "TokensDeposited",
        "inputs": [
            {
                "name": "caller",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "tokenAddress",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "finalTarget",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "CallExecutionFailed",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FailedToGetDynamicValue",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidPatchOffset",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidReceiver",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidReturnDataLength",
        "inputs": []
    },
    {
        "type": "error",
        "name": "MismatchedArrayLengths",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NullAddrIsNotAValidSpender",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NullAddrIsNotAnERC20Token",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ZeroAddress",
        "inputs": []
    }
];
