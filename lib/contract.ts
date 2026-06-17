import { ethers } from "ethers";

const contractAddress =
  process.env.NEXT_PUBLIC_CONTRACT_ADDRESS!;

const abi = [
  "function mintNFT(address recipient, string memory tokenURI) public returns (uint256)",
];

declare global {
  interface Window {
    ethereum?: any;
  }
}

export async function mintNFT(tokenURI: string) {
  if (!window.ethereum) {
    throw new Error("MetaMask not installed");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);

  const signer = await provider.getSigner();

  const contract = new ethers.Contract(
    contractAddress,
    abi,
    signer
  );

  const tx = await contract.mintNFT(
    await signer.getAddress(),
    tokenURI
  );

  await tx.wait();

  return tx.hash;
}