const FoodCard = ({ item }) => {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <img src={item.image} className="h-32 mx-auto" />

      <h3 className="font-semibold mt-3">{item.name}</h3>
      <p className="text-sm text-gray-500">{item.desc}</p>

      <div className="flex justify-between items-center mt-4">
        <span className="font-bold">GBP {item.price}</span>
        <button className="bg-dark text-white w-8 h-8 rounded-full">
          +
        </button>
      </div>
    </div>
  );
};

export default FoodCard;
