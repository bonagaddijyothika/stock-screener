const API_KEY = "F5R873UPD6TS2YUF";

export const searchStocks = async (keyword) => {

  const response = await fetch(
    `https://www.alphavantage.co/query?function=SYMBOL_SEARCH&keywords=${keyword}&apikey=${API_KEY}`
  );

  const data = await response.json();

  // Check API limit
  if (data.Note) {
    console.log("API limit reached");
    return [];
  }

  return data.bestMatches || [];
};