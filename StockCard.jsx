function StockCard({
  stock,
  watchlist,
  setWatchlist
}) {

  const addToWatchlist = () => {

    const exists = watchlist.find(
      item =>
        item["1. symbol"] ===
        stock["1. symbol"]
    );

    if (!exists) {
      setWatchlist([
        ...watchlist,
        stock
      ]);
    }
  };

  return (
    <div
  style={{
    border: "1px solid #e5e7eb",
    padding: "20px",
    borderRadius: "15px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    transition: "0.3s",
    textAlign: "center"
  }}
    >
      <h2
  style={{
    color: "#0f172a",
    fontSize: "28px",
    marginBottom: "10px"
  }}
>
  {stock["1. symbol"]}
</h2>

      <h3 style={{
        color: "#7f9449"
      }} 
      >
        {stock["2. name"]}
      </h3>

      <p style={{
        color: " #7f9449"
      }}
      >
       🌍 Region:
        {stock["4. region"]}
      </p>

      <button
  onClick={addToWatchlist}
  style={{
    backgroundColor: "#b2e3f5",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "10px"
  }}
>
  ⭐ Add to Watchlist
</button>

    </div>
  );
}

export default StockCard;