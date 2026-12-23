import { useState } from "react";

function SearchBar({ onSearch, onClear, activeSearch }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(text.trim());
  }

  function handleReset() {
    setText("");
    onClear();
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        className="search-input"
        placeholder="Search products (e.g. phone, laptop, perfume)..."
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="submit" className="btn btn-primary">
        Search
      </button>
      {(text || activeSearch) && (
        <button type="button" className="btn btn-secondary" onClick={handleReset}>
          Clear
        </button>
      )}
    </form>
  );
}

export default SearchBar;
