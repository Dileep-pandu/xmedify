export default function BookingModal({ hospital, close }) {
  const bookSlot = (time) => {
    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookings.push({
      hospitalName: hospital["Hospital Name"],
      city: hospital.City,
      state: hospital.State,
      date: new Date().toISOString().split("T")[0],
      time
    });

    localStorage.setItem("bookings", JSON.stringify(bookings));
    close();
  };

  return (
    <div style={{ border: "1px solid black", padding: "10px" }}>
      <p>Today</p>
      <p>Morning</p>
      <button onClick={() => bookSlot("Morning")}>9:00 AM</button>

      <p>Afternoon</p>
      <button onClick={() => bookSlot("Afternoon")}>1:00 PM</button>

      <p>Evening</p>
      <button onClick={() => bookSlot("Evening")}>6:00 PM</button>
    </div>
  );
}
