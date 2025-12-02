const Search = ({ searchTerm, setSearchTerm }) => {
  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="relative w-full">
      {/* ICON */}
      <img
        src="search.svg"
        alt="search"
        className="w-5 h-5 opacity-70 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
      />

      {/* INPUT */}
      <input
        type="text"
        value={searchTerm}
        onChange={handleChange}
        placeholder="Search through thousands of movies"
        className="bg-gray-800 w-full pl-10 pr-4 py-3 rounded-lg text-white text-sm outline-none"
        autoComplete="off"
      />
    </div>
  );
};

export default Search;
