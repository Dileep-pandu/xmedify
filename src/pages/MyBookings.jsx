export default function MyBookings() {
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  return (
    <div>
      <h1>My Bookings</h1>

      {bookings.map((b, i) => (
        <div key={i} style={{ border: "1px solid #ccc", margin: "10px" }}>
          <h3>{b.hospitalName}</h3>
          <p>{b.city}, {b.state}</p>
          <p>Date: {b.date}</p>
          <p>Time: {b.time}</p>
        </div>
      ))}
    </div>
  );
}
