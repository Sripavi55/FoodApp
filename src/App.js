import "./index.css";
import { burgers, fries, drinks } from "./data/menuData";

function App() {
  return (
    <div className="bg-gray-100">

     {/* PROMO BAR */}
<div className="bg-white px-10 py-3 flex justify-between items-center text-sm shadow-sm">
  <p>
    Get <b>5% Off</b> your first order,{" "}
    <span className="text-orange-500 font-semibold">
      Promo: ORDER5
    </span>
  </p>

  <div className="flex items-center gap-6">
    <p className="flex items-center gap-1">
      📍 Regent Street, A4, A4201, London
      <span className="text-orange-500 cursor-pointer ml-2">
        Change location
      </span>
    </p>

    <div className="bg-green-600 text-white px-5 py-2 rounded-xl flex items-center gap-4">
      <span>🏠</span>
      <span>23 Items</span>
      <span className="font-bold">GBP 79.89</span>
      <span className="bg-white text-green-600 rounded-full px-2">⬇</span>
    </div>
  </div>
</div>

{/* NAV BAR */}
<div className="bg-white px-10 py-5 flex justify-between items-center">
  <div className="text-4xl font-bold">
    Order<span className="text-orange-500">.</span>
    <span className="text-orange-500 text-xl">uk</span>
  </div>

  <div className="flex gap-8 items-center">
    <span className="cursor-pointer">Home</span>
    <span className="cursor-pointer">Special Offers</span>
    <span className="bg-orange-500 text-white px-5 py-2 rounded-full">
      Restaurants
    </span>
    <span className="cursor-pointer">Track Order</span>

    <button className="bg-slate-900 text-white px-6 py-2 rounded-full flex items-center gap-2">
      👤 Login/Signup
    </button>
  </div>
</div>

{/* HERO SECTION */}
<div className="px-10 py-10">
  <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl flex items-center justify-between p-10 relative">

    {/* LEFT CONTENT */}
    <div className="max-w-xl">
      <p className="opacity-80 mb-2">I'm lovin’ it!</p>

      <h1 className="text-4xl font-bold mb-6">
        McDonald’s East London
      </h1>

      <div className="flex gap-4 mb-6">
        <div className="border border-white/40 px-5 py-2 rounded-full flex items-center gap-2">
          🧾 Minimum Order: 12 GBP
        </div>

        <div className="border border-white/40 px-5 py-2 rounded-full flex items-center gap-2">
          🚴 Delivery in 20–25 Minutes
        </div>
      </div>

      <button className="bg-orange-500 px-6 py-3 rounded-xl font-semibold">
        ⏰ Open until 3:00 AM
      </button>
    </div>

    {/* RIGHT IMAGE */}
    <div className="relative">
      <img
        src="https://kfoods.com/images1/newrecipeicon/zinger-burger_4521.jpg"
        alt="Burger"
        className="w-[420px] rounded-xl"
      />

      {/* RATING CARD */}
      <div className="absolute -left-16 bottom-10 bg-white text-black p-4 rounded-xl shadow">
        <h2 className="text-3xl font-bold">3.4</h2>
        <p className="text-orange-500">★★★★☆</p>
        <p className="text-sm text-gray-500">
          1,360 reviews
        </p>
      </div>
    </div>

  </div>
</div>


      {/* CATEGORY BAR */}
      <div className="bg-orange-500 px-10 py-3 overflow-x-auto">
        <div className="flex gap-4 text-white w-max">
          {[
            "Offers","Burgers","Fries","Snacks","Salads",
            "Cold drinks","Happy Meal","Desserts","Hot drinks","Sauces"
          ].map(c => (
            <button
              key={c}
              className="px-4 py-1 rounded hover:bg-white hover:text-orange-500"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* OFFERS */}
      <div className="px-10 py-8 grid grid-cols-3 gap-6">
        <Offer
          img="https://images.unsplash.com/photo-1528605248644-14dd04022da1"
          title="First Order Discount"
        />
        <Offer
          img="https://images.unsplash.com/photo-1506089676908-3592f7389d4d"
          title="Vegan Discount"
        />
        <Offer
          img="https://images.unsplash.com/photo-1563805042-7684c019e1cb"
          title="Free Ice Cream Offer"
        />
      </div>

      {/* MENU */}
     {/* BURGERS (CUSTOM CARD STYLE) */}
<div className="px-10 py-10">
  <h2 className="text-3xl font-bold mb-8">Burgers</h2>

  <div className="grid grid-cols-3 gap-8">
    {burgers.map((item) => (
      <div
        key={item.id}
        className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center"
      >
        <div className="w-2/3">
          <h3 className="font-bold text-lg mb-2">
            {item.name}
          </h3>

          <p className="text-sm text-gray-600 mb-4">
            1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger,
            3 medium sized French Fries, 3 cold drinks
          </p>

          <p className="font-bold">
            GBP {item.price}
          </p>
        </div>

        <div className="relative bg-yellow-400 rounded-lg p-4 w-40 h-40 flex items-center justify-center">
          <img
            src={item.image}
            alt={item.name}
            className="h-full object-contain"
          />

          <button className="absolute -bottom-3 -right-3 bg-slate-900 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl shadow">
            +
          </button>
        </div>
      </div>
    ))}
  </div>
</div>

<div className="px-10 py-10">
  <h2 className="text-3xl font-bold text-orange-500 mb-8">Fries</h2>

  <div className="grid grid-cols-3 gap-8">
    {fries.map((item) => (
      <div
        key={item.id}
        className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center"
      >
        <div className="w-2/3">
          <h3 className="font-bold text-lg mb-2">
            {item.name}
          </h3>

          <p className="text-sm text-gray-600 mb-4">
            1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger,
            3 medium sized French Fries, 3 cold drinks
          </p>

          <p className="font-bold">
            GBP {item.price}
          </p>
        </div>
        <div className="relative rounded-lg overflow-hidden w-40 h-40 flex items-center justify-center bg-gray-100">
          <img
            src={item.image}
            alt={item.name}
            className="h-full object-contain"
          />
          <button className="absolute -bottom-3 -right-3 bg-slate-900 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl shadow">
            +
          </button>
        </div>
      </div>
    ))}
  </div>
</div>

      {/* COLD DRINKS (CUSTOM CARD STYLE) */}
<div className="px-10 py-10">
  <h2 className="text-3xl font-bold text-orange-500 mb-8">
    Cold Drinks
  </h2>

  <div className="grid grid-cols-3 gap-8">
    {drinks.map((item) => (
      <div
        key={item.id}
        className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center"
      >
        <div className="w-2/3">
          <h3 className="font-bold text-lg mb-2">
            {item.name}
          </h3>

          <p className="text-sm text-gray-600 mb-4">
            Refreshing chilled beverage served cold to quench your thirst.
          </p>

          <p className="font-bold">
            GBP {item.price}
          </p>
        </div>
        <div className="relative rounded-lg overflow-hidden w-40 h-40 flex items-center justify-center bg-gray-100">
          <img
            src={item.image}
            alt={item.name}
            className="h-full object-contain"
          />
          <button className="absolute -bottom-3 -right-3 bg-slate-900 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl shadow">
            +
          </button>
        </div>
      </div>
    ))}
  </div>
</div>


      {/* DELIVERY / CONTACT / OPERATIONAL INFO */}
      <div className="px-10 py-12">
        <div className="grid grid-cols-3 bg-white rounded-xl shadow overflow-hidden">

          {/* Delivery Info */}
          <div className="p-8">
            <h3 className="font-bold text-lg mb-4">🚚 Delivery information</h3>
            <p><b>Monday:</b> 12:00 AM–3:00 AM, 8:00 AM–3:00 AM</p>
            <p><b>Tuesday:</b> 8:00 AM–3:00 AM</p>
            <p><b>Wednesday:</b> 8:00 AM–3:00 AM</p>
            <p><b>Thursday:</b> 8:00 AM–3:00 AM</p>
            <p><b>Friday:</b> 8:00 AM–3:00 AM</p>
            <p><b>Saturday:</b> 8:00 AM–3:00 AM</p>
            <p><b>Sunday:</b> 8:00 AM–12:00 AM</p>
            <p className="mt-4 text-sm">
              <b>Estimated time until delivery:</b> 20 min
            </p>
          </div>

          {/* Contact Info */}
          <div className="p-8 border-l">
            <h3 className="font-bold text-lg mb-4">📞 Contact information</h3>
            <p className="text-sm text-gray-600 mb-4">
              If you have allergies or dietary restrictions, please contact the
              restaurant.
            </p>
            <p className="font-semibold">Phone number</p>
            <p className="text-orange-500">+934443-43</p>
            <p className="font-semibold mt-4">Website</p>
            <a
              href="http://mcdonalds.uk/"
              className="text-orange-500"
              target="_blank"
              rel="noreferrer"
            >
              http://mcdonalds.uk/
            </a>
          </div>

          {/* Operational Times */}
          <div className="bg-slate-900 text-white p-8">
            <h3 className="font-bold text-lg mb-4">⏰ Operational Times</h3>
            <p>Monday: 8:00 AM–3:00 AM</p>
            <p>Tuesday: 8:00 AM–3:00 AM</p>
            <p>Wednesday: 8:00 AM–3:00 AM</p>
            <p>Thursday: 8:00 AM–3:00 AM</p>
            <p>Friday: 8:00 AM–3:00 AM</p>
            <p>Saturday: 8:00 AM–3:00 AM</p>
            <p>Sunday: 8:00 AM–3:00 AM</p>
          </div>

        </div>
      </div>

  {/* MAP SECTION */}
<div className="px-10 pb-20">
  <div className="relative rounded-2xl overflow-hidden shadow-lg">

    <iframe
      title="McDonalds South London Map"
      src="https://www.google.com/maps?q=McDonald's South London&output=embed"
      className="w-full h-[450px] border-0"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />

    {/* LEFT INFO CARD */}
    <div className="absolute top-10 left-10 bg-slate-900 text-white p-6 rounded-xl w-80 z-10">
      <h3 className="text-xl font-bold">McDonald's</h3>
      <p className="text-orange-400 font-semibold">South London</p>

      <p className="text-sm mt-4 leading-relaxed">
        Tooley St, London Bridge,<br />
        London SE1 2TF,<br />
        United Kingdom
      </p>

      <p className="mt-4 text-sm font-semibold">Phone number</p>
      <p className="text-orange-400">+934443-43</p>

      <p className="mt-4 text-sm font-semibold">Website</p>
      <a
        href="http://mcdonalds.uk/"
        target="_blank"
        rel="noreferrer"
        className="text-orange-400"
      >
        http://mcdonalds.uk/
      </a>
    </div>

  </div>
</div>



      {/* CUSTOMER REVIEWS */}
<div className="bg-gray-300 py-14 px-10">
  <div className="flex justify-between items-center mb-10">
    <h2 className="text-3xl font-bold">Customer Reviews</h2>

    <div className="flex gap-3">
      <button className="bg-orange-500 text-white w-10 h-10 rounded-full">
        ←
      </button>
      <button className="bg-orange-500 text-white w-10 h-10 rounded-full">
        →
      </button>
    </div>
  </div>

  <div className="grid grid-cols-3 gap-6">
    {[1, 2, 3].map((i) => (
      <div key={i} className="bg-white rounded-xl p-6 shadow">
        <div className="flex items-center gap-3 mb-4">
          <img
            src="https://i.pravatar.cc/40"
            className="rounded-full"
            alt="user"
          />
          <div>
            <p className="font-semibold">St Glx</p>
            <p className="text-orange-500 text-sm">South London</p>
          </div>

          <div className="ml-auto text-orange-500">
            ★★★★★
          </div>
        </div>

        <p className="text-sm text-gray-600 mb-4">
          The positive aspect was undoubtedly the efficiency of the service.
          The queue moved quickly, the staff was friendly, and the food was
          up to the usual McDonald's standard – hot and satisfying.
        </p>

        <p className="text-sm text-gray-500 flex items-center gap-1">
          ⏱ 24th September, 2023
        </p>
      </div>
    ))}
  </div>

  {/* OVERALL RATING */}
  <div className="text-center mt-12">
    <h1 className="text-5xl font-bold">3.4</h1>
    <p className="text-orange-500 text-xl">★★★★☆</p>
    <p className="text-gray-600">1,360 reviews</p>
  </div>
</div>


     {/* SIMILAR RESTAURANTS */}
<div className="px-10 py-14">
  <h2 className="text-2xl font-bold mb-8">Similar Restaurants</h2>

  <div className="grid grid-cols-6 gap-6">
    {[
      { name: "McDonald's London", img: "https://upload.wikimedia.org/wikipedia/commons/4/4b/McDonald%27s_logo.svg" },
      { name: "Papa Johns", img: "https://i.ytimg.com/vi/e1BNxy_i99A/maxresdefault.jpg" },
      { name: "KFC West London", img: "https://upload.wikimedia.org/wikipedia/sco/b/bf/KFC_logo.svg" },
      { name: "Texas Chicken", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKHA1hvK6i2w7qNgOH-z-tH3EOxu_-xb0GKA&s" },
      { name: "Burger King", img: "https://logos-world.net/wp-content/uploads/2020/05/Burger-King-Logo.png" },
      { name: "Shaurma 1", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc-flscwTLM2b3d1__NALp-gEP-Vz5eahHhA&s" },
    ].map((r) => (
      <div
        key={r.name}
        className="bg-white rounded-xl shadow overflow-hidden text-center"
      >
        <div className="h-28 flex items-center justify-center p-4">
          <img src={r.img} className="h-full object-contain" alt={r.name} />
        </div>
        <div className="bg-orange-500 text-white py-2 text-sm">
          {r.name}
        </div>
      </div>
    ))}
  </div>
</div>


      {/* FOOTER */}
      <div className="bg-slate-900 text-white px-10 py-10 grid grid-cols-3 gap-6">
        <div>
          <h2 className="text-xl font-bold">Order</h2>
          <p className="text-sm mt-2">Get exclusive deals in your inbox</p>
        </div>

        <div>
          <h3 className="font-bold mb-2">Legal Pages</h3>
          <p className="text-sm">Terms & Conditions</p>
          <p className="text-sm">Privacy Policy</p>
        </div>

        <div>
          <h3 className="font-bold mb-2">Important Links</h3>
          <p className="text-sm">Help</p>
          <p className="text-sm">Contact</p>
        </div>
      </div>

    </div>
  );
}

/* SMALL COMPONENTS */
const Offer = ({ img, title }) => (
  <div className="bg-white rounded-xl shadow overflow-hidden">
    <img src={img} className="h-40 w-full object-cover" alt={title} />
    <div className="p-4 font-bold">{title}</div>
  </div>
);

const Section = ({ title, items }) => (
  <div className="px-10 py-8">
    <h2 className="text-2xl font-bold mb-6">{title}</h2>
    <div className="grid grid-cols-4 gap-6">
      {items.map(item => (
        <div key={item.id} className="bg-white p-4 rounded-xl shadow">
          <img src={item.image} className="h-32 mx-auto" alt={item.name} />
          <h3 className="font-semibold mt-2">{item.name}</h3>
          <p className="text-sm text-gray-500">{item.desc}</p>
          <div className="flex justify-between mt-3">
            <span>GBP {item.price}</span>
            <button className="bg-slate-900 text-white w-8 h-8 rounded-full">+</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Review = () => (
  <div className="bg-white p-6 rounded-xl shadow w-80">
    ⭐⭐⭐⭐☆
    <p className="text-sm mt-2">Great food and fast delivery!</p>
  </div>
);

export default App;
