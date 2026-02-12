const Header = () => {
  return (
    <header className="flex items-center justify-between px-10 py-4 bg-white shadow">
      <div>
        <h1 className="text-2xl font-bold text-primary">Order</h1>
        <p className="text-xs text-gray-500">Regent Street, London</p>
      </div>

      <div className="flex items-center gap-6">
        <input
          type="text"
          placeholder="Search menu..."
          className="border px-4 py-2 rounded-lg"
        />

        <button className="bg-primary text-white px-5 py-2 rounded-lg">
          Login / Signup
        </button>
      </div>
    </header>
  );
};

export default Header;
