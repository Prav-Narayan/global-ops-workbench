type SearchResultCardProps = {
  id: string;
  status: string;
}

function SearchResultCard({
  id,
  status,
}: SearchResultCardProps) {
  return (
    <div className="search-card">
      <h3>{id}</h3>
      <p>Status: {status}</p>
    </div>
  );
}

export default SearchResultCard;
