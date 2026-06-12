function SearchBar({ search, setSearch }) {
  return (
    <div style={{ margin: "20px" }}>
      <input
        type="text"
        placeholder="Search Stock..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          fontSize: "16px"
        }}
      />
    </div>
  );
}

export default SearchBar;