import React, { useState } from "react";
import PortfolioSummary from "./PortfolioSummary";
import AssetEditor from "./AssetEditor";

interface Asset {
  id: number;
  name: string;
  symbol: string;
  value: number;
  change: number;
}

const App: React.FC = () => {
  const [assets, setAssets] = useState<Asset[]>([
    { id: 1, name: "Apple", symbol: "AAPL", value: 150, change: 2 },
    { id: 2, name: "Google", symbol: "GOOG", value: 2800, change: -1 },
    { id: 3, name: "Bitcoin", symbol: "BTC", value: 30000, change: 5 },
  ]);

  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleUpdate = (updatedAsset: Asset) => {
    setAssets(prev =>
      prev.map(a => (a.id === updatedAsset.id ? updatedAsset : a))
    );
    setSelectedId(null);
  };

  const selectedAsset = assets.find(a => a.id === selectedId);

  return (
    <div>
      <h1>Smart Portfolio Dashboard</h1>

      <h2>Assets</h2>
      <ul>
        {assets.map(a => (
          <li key={a.id}>
            {a.name} ({a.symbol}) — ${a.value} ({a.change}%)
            <button onClick={() => setSelectedId(a.id)}>Edit</button>
          </li>
        ))}
      </ul>

      {selectedAsset && (
        <AssetEditor asset={selectedAsset} onUpdate={handleUpdate} />
      )}

      <PortfolioSummary assets={assets} />
    </div>
  );
};

export default App;
