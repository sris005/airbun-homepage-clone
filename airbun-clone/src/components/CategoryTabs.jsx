const categories = [
  "All",
  "Beach",
  "Mountains",
  "City",
  "Luxury",
  "Camping",
];

function CategoryTabs({ selectedCategory, setSelectedCategory }) {
  return (
    <div className="flex gap-8 px-6 py-6 overflow-x-auto border-b">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelectedCategory(cat)}
          className={`pb-2 text-sm font-medium whitespace-nowrap ${
            selectedCategory === cat
              ? "border-b-2 border-black text-black"
              : "text-gray-500 hover:text-black"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryTabs;
