export default function FilterBar({ search, setSearch, category, setCategory, sortOrder, setSortOrder, categories, onClear }) {
  return (
    <div className="filter-bar">
      <input type="text" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="All">All Categories</option>
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
        <option value="">Sort Price</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>
      <button className="clear-btn" onClick={onClear}>Clear All</button>
    </div>
  );
}