"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmergencyPauseAbi = void 0;
exports.EmergencyPauseAbi = [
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
];
