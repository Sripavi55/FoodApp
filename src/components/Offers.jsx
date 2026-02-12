const Offers = () => {
  return (
    <section className="px-10 py-8 grid grid-cols-3 gap-6">
      {[
        "🎉 First Order Discount",
        "🌱 Vegan Discount",
        "🍦 Free Ice Cream Offer",
      ].map((offer) => (
        <div
          key={offer}
          className="bg-white p-6 rounded-xl shadow font-semibold"
        >
          {offer}
        </div>
      ))}
    </section>
  );
};

export default Offers;
