export default function SearchBar({ value, onChange }) {
  return (
    <input
      placeholder="Search items by name…"
      value={value}
      onChange={e => onChange(e.target.value)}
      aria-label="Search inventory"
    />
  )
}
