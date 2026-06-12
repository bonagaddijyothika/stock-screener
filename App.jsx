import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import StockCard from "./components/StockCard";
import { searchStocks } from "./services/stockApi";

function App() {
  const [search, setSearch] = useState("");
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortOrder, setSortOrder] = useState("A-Z");
  const [regionFilter, setRegionFilter] = useState("All");
  const [watchlist, setWatchlist] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);

  useEffect(() => {
    const fetchStocks = async () => {
      if (search.length > 1) {
        setSearchHistory((prev) => {
  if (!prev.includes(search)) {
    return [search, ...prev].slice(0, 5);
  }
  return prev;
});
        setLoading(true);

        const data = await searchStocks(search);

        setStocks(data || []);

        setLoading(false);
      } else {
        setStocks([]);
      }
    };

    fetchStocks();
  }, [search]);
  const filteredStocks =
  regionFilter === "All"
    ? stocks
    : stocks.filter(
        (stock) =>
          stock["4. region"] === regionFilter
      );
  const sortedStocks = [...filteredStocks].sort((a, b) => {
  if (sortOrder === "A-Z") {
    return a["1. symbol"].localeCompare(
      b["1. symbol"]
    );
  }

  return b["1. symbol"].localeCompare(
    a["1. symbol"]
  );
});

  return (
    <div
    style={{
      backgroundColor:
        darkMode ? "#0f172a" : "#f8fafc",
      color:
        darkMode ? "white" : "black",
      minHeight: "100vh"
    }}
  >
      <Navbar />
      

      <SearchBar
        search={search}
        setSearch={setSearch}
      />
      <button
  onClick={() => setDarkMode(!darkMode)}
  style={{
    margin: "20px",
    padding: "10px"
  }}
>
  {darkMode
    ? "☀ Light Mode"
    : "🌙 Dark Mode"}
</button>
      <div style={{ margin: "20px" }}>
  <label>Sort By: </label>

  <select
    value={sortOrder}
    onChange={(e) =>
      setSortOrder(e.target.value)
    }
  >
    <option value="A-Z">A-Z</option>

    <option value="Z-A">Z-A</option>
  </select>
</div>
<div style={{ margin: "20px" }}>
  <label>Region: </label>

  <select
    value={sortOrder}
    onChange={(e) =>
      setSortOrder(e.target.value)
    }
  >
    <option value="A-Z">A-Z</option>
    <option value="Z-A">Z-A</option>
  </select>
</div>

<div style={{ margin: "20px" }}>
  <label>Region: </label>

  <select
    value={regionFilter}
    onChange={(e) =>
      setRegionFilter(e.target.value)
    }
  >
    <option value="All">All</option>

    <option value="United States">
      United States
    </option>

    <option value="India">
      India
    </option>

    <option value="Canada">
      Canada
    </option>
  </select>
</div>

      {loading && <h2
      style={{
      padding: "20px"
    }}
  >
    🔄 Loading Stocks...Loading...</h2>}

      {stocks.length > 0 && (
  <div
    style={{
      margin: "20px",
      padding: "20px",
      backgroundColor: "#a0d281",
      color: "white",
      borderRadius: "12px",
      fontSize: "22px",
      fontWeight: "bold",
      textAlign: "center"
    }}
  >
    📊 Found {stocks.length} Stocks
  </div>
)}
<h2
  style={{
    padding: "20px"
  }}
>
  ⭐ Watchlist
</h2>
{watchlist.length === 0 && (
  <p
    style={{
      paddingLeft: "20px"
    }}
  >
  </p>
)}

  <ul>
  {watchlist.map((item, index) => (
    <li
      key={index}
      style={{
        margin: "10px",
        display: "flex",
        gap: "10px",
        alignItems: "center"
      }}
    >
      {item["1. symbol"]}

      <button
        onClick={() => {
          const updated =
            watchlist.filter(
              stock =>
                stock["1. symbol"] !==
                item["1. symbol"]
            );

          setWatchlist(updated);
        }}
      >
        ❌
      </button>

    </li>
  ))}
</ul>
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          padding: "20px",
          marginTop: "20px",
        }}
      >
        {sortedStocks.map((stock, index) => (
          <StockCard
            key={index}
            stock={stock}
            watchlist={watchlist}
  setWatchlist={setWatchlist}
          />
        ))}
        <footer
  style={{
    
  }}
>
  
</footer>
      </div>
    </div>
  );
}

export default App;