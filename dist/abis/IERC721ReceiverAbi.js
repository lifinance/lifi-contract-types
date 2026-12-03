"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IERC721ReceiverAbi = void 0;
exports.IERC721ReceiverAbi = [
    {
        "type": "function",
        "name": "onERC721Received",
        "inputs": [
            {
                "name": "operator",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "from",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bytes4",
                "internalType": "bytes4"
            }
        ],
        "stateMutability": "nonpayable"
    }
];
