import FoodCard from "./FoodCard";

const MenuSection = ({ title, items }) => {
  return (
    <section className="px-10 py-8">
      <h2 className="text-2xl font-bold mb-6">{title}</h2>

      <div className="grid grid-cols-4 gap-6">
        {items.map((item) => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
