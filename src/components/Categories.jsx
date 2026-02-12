const categories = [
  "Offers",
  "Burgers",
  "Fries",
  "Snacks",
  "Salads",
  "Cold Drinks",
  "Desserts",
];

const Categories = () => {
  return (
    <div className="px-10 overflow-x-auto">
      <div className="flex gap-4 bg-primary text-white px-4 py-2 rounded-lg w-max">
        {categories.map((cat) => (
          <button
            key={cat}
            className="px-4 py-1 rounded hover:bg-white hover:text-primary"
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Categories;
