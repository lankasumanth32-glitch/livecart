const SearchBar = ({ onSearch }) => {
  return (
    <input
      type="text"
      className="um-search-input"
      placeholder="Search by name or email..."
      onChange={(e) => onSearch(e.target.value)}
    />
  );
};

export default SearchBar;