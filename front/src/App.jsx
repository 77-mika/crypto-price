import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import SearchBar from "./SearchBar";

function App() {
	const [coinData,setCoinData] = useState(null);

	const handleSearchCoin = async (coin)=>{
		try{
			const res = await fetch(`http://127.0.0.1:8001/api/crypto/${coin.id}/`);
			if (!res.ok) throw new Error("coin not found");
			const data = await res.json();
			setCoinData(data)
		}catch (err){
			console.error(err);
			setCoinData(null)
		}
	};

	  return (
    <div className="app-container  ">
      <SearchBar onSelect={handleSearchCoin} />
      {coinData && (
        <div className="coin-card">
          <h2 className="coin-name">{coinData.name}</h2>
          <p className="coin-symbol " >Symbol: {coinData.symbol}</p>
          <p className="coin-price" >Price: ${coinData.price_usd}</p>
        </div>
      )}
    </div>
  );
}

export default App;
