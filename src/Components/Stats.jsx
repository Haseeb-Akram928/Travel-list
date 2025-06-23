export default function Stats({ items }) {
  if (!items.length)
    <p className="stats">
      <em>Start adding some items to your packing list ✈</em>
    </p>;

  const numItems = items.length;
  const packedItems = items.filter((item) => item.packed).length;
  const percentage = Math.round((packedItems / numItems) * 100);

  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? "You have everything to go. Please go!"
          : `💼 You have an ${numItems} items on your list, and you already packed
        ${packedItems} (${percentage}%)`}
      </em>
    </footer>
  );
}
