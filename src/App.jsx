import Header from "./components/Header";
import Hero from "./components/Hero";
import Offers from "./components/Offers";
import Categories from "./components/Categories";
import MenuSection from "./components/MenuSection";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";

import { burgers, fries, drinks } from "./data/menuData";

function App() {
  return (
    <div className="bg-gray-100">
      <Header />
      <Hero />
      <Offers />
      <Categories />

      <MenuSection title="Burgers" items={burgers} />
      <MenuSection title="Fries" items={fries} />
      <MenuSection title="Cold Drinks" items={drinks} />

      <Reviews />
      <Footer />
    </div>
  );
}

export default App;
