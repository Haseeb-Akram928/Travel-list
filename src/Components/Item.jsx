export default function Item({ item, onDelete, onToggle }) {
  return (
    <li>
      <input
        type="checkbox"
        aria-label={`Packed: ${item.description}`}
        checked={item.packed}
        onChange={() => onToggle(item.id)}
      />
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.quantity} {item.description}
      </span>
      <button
        type="button"
        aria-label={`Delete ${item.description}`}
        onClick={() => onDelete(item.id)}
      >
        ❌
      </button>
    </li>
  );
}
