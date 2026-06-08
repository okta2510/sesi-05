import Input from '../atoms/Input';
import Select from '../atoms/Select';

export default function FilterBar({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  availability,
  onAvailabilityChange,
  categories,
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <Input
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search product..."
      />
      <Select value={category} onChange={(event) => onCategoryChange(event.target.value)}>
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </Select>
      <Select value={availability} onChange={(event) => onAvailabilityChange(event.target.value)}>
        <option value="All">All status</option>
        <option value="available">Available</option>
        <option value="preorder">Preorder</option>
        <option value="out of stock">Out of stock</option>
      </Select>
    </div>
  );
}
