import Layout from "../components/Layout";
import Card from "../components/Card";

export default function Home() {
  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-4">Welcome to E-Marketplace</h1>
      <Card title="Tokenized Land" description="Buy & Sell verified land titles safely.">
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">Explore</button>
      </Card>
    </Layout>
  );
}

