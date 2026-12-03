export const IExecutorAbi = [
  {
    "type": "function",
    "name": "swapAndCompleteBridgeTokens",
    "inputs": [
      {
        "name": "_transactionId",
        "type": "bytes32",
        "internalType": "bytes32"
      },
      {
        "name": "_swapData",
        "type": "tuple[]",
        "internalType": "struct LibSwap.SwapData[]",
        "components": [
          {
            "name": "callTo",
            "type": "address",
            "internalType": "address"
          },
          {
            "name": "approveTo",
            "type": "address",
            "internalType": "address"
          },
          {
            "name": "sendingAssetId",
            "type": "address",
            "internalType": "address"
          },
          {
            "name": "receivingAssetId",
            "type": "address",
            "internalType": "address"
          },
          {
            "name": "fromAmount",
            "type": "uint256",
            "internalType": "uint256"
          },
          {
            "name": "callData",
            "type": "bytes",
            "internalType": "bytes"
          },
          {
            "name": "requiresDeposit",
            "type": "bool",
            "internalType": "bool"
          }
        ]
      },
      {
        "name": "transferredAssetId",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "receiver",
        "type": "address",
        "internalType": "address payable"
      }
    ],
    "outputs": [],
    "stateMutability": "payable"
  }
] as const
