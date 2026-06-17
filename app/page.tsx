"use client";

import { useState } from "react";
import { connectWallet } from "@/lib/wallet";
import { uploadMetadata } from "@/lib/ipfs";
import { mintNFT } from "@/lib/contract";

export default function Home() {
  const [account, setAccount] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [txHash, setTxHash] = useState("");

  const handleConnect = async () => {
    try {
      const wallet = await connectWallet();
      setAccount(wallet);
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleMint = async () => {
    try {
      setLoading(true);

      const tokenURI = await uploadMetadata(
        name,
        description,
        imageUrl
      );

      const tx = await mintNFT(tokenURI);

      setTxHash(tx);

      alert("NFT Minted Successfully!");
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        maxWidth: "700px",
        margin: "50px auto",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <h1>NFT Mint App</h1>

      {!account ? (
        <button onClick={handleConnect}>
          Connect Wallet
        </button>
      ) : (
        <p>
          Connected: {account}
        </p>
      )}

      <hr />

      <h2>Create NFT</h2>

      <input
        type="text"
        placeholder="NFT Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={inputStyle}
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={inputStyle}
      />

      <input
        type="text"
        placeholder="Image IPFS URL"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        style={inputStyle}
      />

      <button
        onClick={handleMint}
        disabled={loading}
        style={buttonStyle}
      >
        {loading ? "Minting..." : "Mint NFT"}
      </button>

      {txHash && (
        <div style={{ marginTop: "20px" }}>
          <h3>Transaction Hash</h3>
          <p>{txHash}</p>
        </div>
      )}
    </main>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
};

const buttonStyle = {
  padding: "12px 20px",
  cursor: "pointer",
};