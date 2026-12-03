export const IVelodromeV2PoolFactoryAbi = [
  {
    "type": "function",
    "name": "getFee",
    "inputs": [
      {
        "name": "_pool",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "_stable",
        "type": "bool",
        "internalType": "bool"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  }
] as const
