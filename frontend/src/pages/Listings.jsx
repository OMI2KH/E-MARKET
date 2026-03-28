import { useEffect, useState } from "react";
import API from "../services/api";
import Layout from "../components/Layout";
import Card from "../components/Card";

export default function Listings() {
  const [lands, setLands] = useState([]);

  useEffect(() => {
    API.get("/lands")
      .then((res) => setLands(res.data))
      .catch(() => alert("❌ Failed to fetch listings"));
  }, []);

  return (
    <Layout>
      <h1 className="text-xl font-bold mb-4">Land Listings</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {lands.map((land) => (
          <Card
            key={land._id}
            title={land.location}
            description={`Size: ${land.size} sq.m`}
          >
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg">
              Buy Token
            </button>
          </Card>
        ))}
      </div>
    </Layout>
  );
}
