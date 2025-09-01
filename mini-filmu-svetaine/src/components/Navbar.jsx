import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/" style={{ margin: "10px" }}>Home</Link>
      <Link to="/movies" style={{ margin: "10px" }}>Movies</Link>
      <Link to="/about" style={{ margin: "10px" }}>About</Link>
    </nav>
  );
}

export default Navbar;
