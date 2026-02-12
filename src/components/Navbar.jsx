import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <Link to="/">Find Doctors</Link> |{" "}
      <Link to="/">Hospitals</Link> |{" "}
      <Link to="/">Medicines</Link> |{" "}
      <Link to="/my-bookings">My Bookings</Link>
    </nav>
  );
}
