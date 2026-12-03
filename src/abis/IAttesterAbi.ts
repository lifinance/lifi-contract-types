export const IAttesterAbi = [
  {
    "type": "function",
    "name": "attest",
    "inputs": [
      {
        "name": "_facetCalldata",
        "type": "bytes",
        "internalType": "bytes"
      },
      {
        "name": "_attesterData",
        "type": "bytes",
        "internalType": "bytes"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  }
] as const
