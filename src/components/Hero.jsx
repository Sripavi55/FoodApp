const Hero = () => {
  return (
    <section className="bg-dark text-white px-10 py-12 flex justify-between items-center">
      <div>
        <p className="opacity-80">I'm lovin’ it!</p>
        <h2 className="text-4xl font-bold mt-2">
          McDonald’s East London
        </h2>
        <p className="mt-2">⭐ 3.4 • Delivery in 20–30 mins</p>

        <button className="mt-4 bg-primary px-6 py-2 rounded-lg">
          Open until 11:00 PM
        </button>
      </div>

      <img
        src="https://i.imgur.com/Fd7ZK9E.png"
        className="w-80"
        alt="Food"
      />
    </section>
  );
};

export default Hero;
