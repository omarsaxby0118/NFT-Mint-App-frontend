import axios from "axios";

export async function uploadJSONToIPFS(metadata: any) {
  const response = await axios.post(
    "https://api.pinata.cloud/pinning/pinJSONToIPFS",
    metadata,
    {
      headers: {
        pinata_api_key: process.env.NEXT_PUBLIC_PINATA_KEY!,
        pinata_secret_api_key:
          process.env.NEXT_PUBLIC_PINATA_SECRET!,
      },
    }
  );

  return `ipfs://${response.data.IpfsHash}`;
}