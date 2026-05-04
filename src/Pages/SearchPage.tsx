import { useState } from "react";
import SearchResultCard from "../components/SearchResultCard";

type SearchResult = {
  id: string;
  status: string;
};

function SearchPage() {
  const [searchText, setSearchText] = useState("");
  const [searchResults, setSearchResults] =
    useState<SearchResult[]>([]);
  const [error, setError] =
    useState<string | null>(null);
  const [hasSearched, setHasSearched] =
    useState(false);
  const [isLoading, setIsLoading] =
    useState(false);

  function handleSearch() {
    setHasSearched(true);
    setIsLoading(true);

    const ids = searchText
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean);

    const results = ids.map((id) => ({
      id,
      status: "Found",
    }));

    if (ids.length > 5) {
      setError("Maximum 5 IDs allowed");
      setIsLoading(false);
      return;
    }

    setTimeout(() => {
      setError(null);
      setSearchResults(results);
      setIsLoading(false);
    }, 1500);
  }

  function handleClear() {
    setHasSearched(false);
    setSearchText("");
    setSearchResults([]);
    setError(null);
    setIsLoading(false);
  }

  return (
    <>
      <div className="search-controls">
        <input
          type="text"
          value={searchText}
          onChange={(e) =>
            setSearchText(e.target.value)
          }
        />

        <button onClick={handleSearch}>
          Search
        </button>

        <button onClick={handleClear}>
          Clear
        </button>
      </div>

      {error && <p>{error}</p>}

      {isLoading && <p>Searching...</p>}

      {hasSearched &&
        searchResults.length === 0 &&
        !error &&
        !isLoading && (
          <p>No results found</p>
        )}

      <div className="search-results">
        {searchResults.map((result) => (
          <SearchResultCard
            key={result.id}
            id={result.id}
            status={result.status}
          />
        ))}
      </div>
    </>
  );
}

export default SearchPage;