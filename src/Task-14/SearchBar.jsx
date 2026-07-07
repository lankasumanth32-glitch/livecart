const SearchBar = ({ onSearch }) => {
  return (
    <div className="search-container">
      <input
        type="text"
        id="search"
        name="search"
        placeholder="Search by name or email..."
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;