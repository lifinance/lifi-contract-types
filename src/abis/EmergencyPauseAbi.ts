export const EmergencyPauseAbi = [
  {
    "type": "function",
    "name": "unpauseDiamond",
    "inputs": [
      {
        "name": "_blacklist",
        "type": "address[]",
        "internalType": "address[]"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  }
] as const
