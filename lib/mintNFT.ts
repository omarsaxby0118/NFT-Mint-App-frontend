import { ethers } from "ethers";

const contractAddress = "YOUR_CONTRACT_ADDRESS";

const abi = [
  "function mintNFT(address recipient, string memory tokenURI) public returns (uint256)"
];

export async function mintNFT(tokenURI: string) {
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