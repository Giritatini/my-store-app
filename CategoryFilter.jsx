export default function CategoryFilter({ value, onChange, categories }) {
  return (
    <select 
      value={value} 
      onChange={e => onChange(e.target.value)} 
      aria-label="Filter by category"
      className="category-filter"
    >
      <option value="">All Categories</option>
      {categories.map(c => (
        <option key={c} value={c}>
          {c.charAt(0).toUpperCase() + c.slice(1)}
        </option>
      ))}
    </select>
  )
}
