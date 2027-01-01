export default function Stats({ items }) {
  if (!items.length)
    return (
      <footer className="stats" aria-live="polite">
        <em>Start adding some items to your packing list ✈</em>
      </footer>
    );

  const numItems = items.length;
  const packedItems = items.filter((item) => item.packed).length;
  // Rounded down, so that 100% always means that everything is packed
  const percentage = Math.floor((packedItems * 100) / numItems);

  return (
    <footer className="stats" aria-live="polite">
      <em>
        {percentage === 100
          ? "You have everything to go. Please go!"
          : `💼 You have ${numItems} ${
              numItems === 1 ? "item" : "items"
            } on your list, and you already packed ${packedItems} (${percentage}%)`}
      </em>
    </footer>
  );
}
