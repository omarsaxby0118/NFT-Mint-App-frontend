import axios from "axios";

export async function uploadMetadata(
  name: string,
  description: string,
  image: string
): Promise<string> {
  const metadata = {
    name,
    description,
    image,
  };

  const response = await axios.post(
    "https://api.pinata.cloud/pinning/pinJSONToIPFS",
    metadata,
    {
      headers: {
        pinata_api_key: process.env.NEXT_PUBLIC_PINATA_API_KEY!,
        pinata_secret_api_key:
          process.env.NEXT_PUBLIC_PINATA_SECRET_API_KEY!,
      },
    }
  );

  return `ipfs://${response.data.IpfsHash}`;
}