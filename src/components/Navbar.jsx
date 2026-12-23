
function Navbar({ cartCount, search, setSearch }) {
  return (
    <nav className="navbar">
      <a href="#" className="logo">NOVA.</a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#categories">Categories</a>
        <a href="#products">Shop</a>
        <a href="#footer">Contact</a>
      </div>

      <div className="nav-actions">
        <input
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <a href="#cart">Bag ({cartCount})</a>
      </div>
    </nav>
  );
}

export default Navbar;
