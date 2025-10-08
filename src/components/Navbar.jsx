import "../styles/main.css";

const Navbar = () => (
  <div className="navbar">
    <h2>Zosh Treading</h2>
    <input type="text" placeholder="Search..." />
    <div>
      <button>All</button>
      <button>Top 50</button>
      <button>Top Gainers</button>
    </div>
  </div>
);

export default Navbar;
