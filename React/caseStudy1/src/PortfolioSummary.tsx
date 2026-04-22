import React from "react";

interface Asset {
  name: string;
  symbol: string;
  value: number;
  change: number;
}

interface PortfolioSummaryProps {
  assets: Asset[];
}

const PortfolioSummary: React.FC<PortfolioSummaryProps> = ({ assets }) => {
  const totalValue = assets.reduce((sum, a) => sum + a.value, 0);

  const averageChange =
    assets.length === 0
      ? 0
      : assets.reduce((sum, a) => sum + a.change, 0) / assets.length;

  return (
    <div>
      <h2>Portfolio Summary</h2>
      <p>Total Value: ${totalValue}</p>
      <p>Average Change: {averageChange}%</p>
    </div>
  );
};

export default PortfolioSummary;
