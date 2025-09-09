export default function CategoryFilter({ value, onChange, categories }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)} aria-label="Filter by category">
      {categories.map(c => <option key={c} value={c}>{c}</option>)}
    </select>
  )
}
