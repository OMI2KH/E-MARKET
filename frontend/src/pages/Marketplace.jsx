import { useEffect, useState } from "react";
import API from "../services/api";
import Layout from "../components/Layout";
import Card from "../components/Card";
import Button from "../components/Button";
import Modal from "../components/Modal";

export default function Marketplace() {
  const [tokens, setTokens] = useState([]);
  const [isModalOpen, setModalOpen] = useState(false);
  const [tokenId, setTokenId] = useState("");
  const [price, setPrice] = useState("");

  // Fetch listed tokens
  useEffect(() => {
    API.get("/transactions/listed")
      .then((res) => setTokens(res.data))
      .catch(() => alert("❌ Failed to fetch marketplace data"));
  }, []);

  // List new token
  const listToken = async () => {
    try {
      await API.post("/transactions/list", { tokenId, price });
      alert("✅ Token listed successfully!");
      setModalOpen(false);
      setTokenId("");
      setPrice("");
      window.location.reload();
    } catch (err) {
      alert("❌ Failed to list token");
    }
  };

  // Buy token
  const buyToken = async (id, tokenPrice) => {
    try {
      await API.post("/transactions/buy", { tokenId: id, price: tokenPrice });
      alert("✅ Purchase successful!");
      window.location.reload();
    } catch (err) {
      alert("❌ Purchase failed");
    }
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Marketplace</h1>
        <Button onClick={() => setModalOpen(true)}>+ List Token</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tokens.length > 0 ? (
          tokens.map((t) => (
            <Card
              key={t.tokenId}
              title={`Token #${t.tokenId}`}
              description={`Price: ${t.price} ETH`}
            >
              <Button onClick={() => buyToken(t.tokenId, t.price)}>Buy</Button>
            </Card>
          ))
        ) : (
          <p>No tokens listed yet.</p>
        )}
      </div>

      {/* Modal for listing */}
      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)}>
        <h2 className="text-xl font-bold mb-4">List New Token</h2>
        <input
          type="text"
          placeholder="Token ID"
          className="border p-2 mb-2 w-full rounded"
          value={tokenId}
          onChange={(e) => setTokenId(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price (ETH)"
          className="border p-2 mb-4 w-full rounded"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <Button onClick={listToken}>Submit</Button>
      </Modal>
    </Layout>
  );
}
