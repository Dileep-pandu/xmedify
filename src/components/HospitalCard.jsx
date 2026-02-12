import { useState } from "react";
import BookingModal from "./BookingModal";

export default function HospitalCard({ hospital }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h3>{hospital["Hospital Name"]}</h3>
      <p>{hospital.Address}</p>
      <p>{hospital.City}, {hospital.State} {hospital["ZIP Code"]}</p>
      <p>Rating: {hospital["Overall Rating"]}</p>

      <button onClick={() => setOpen(true)}>
        Book FREE Center Visit
      </button>

      {open && (
        <BookingModal
          hospital={hospital}
          close={() => setOpen(false)}
        />
      )}
    </div>
  );
}
