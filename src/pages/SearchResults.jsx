import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import HospitalCard from "../components/HospitalCard";

export default function SearchResults() {
  const [params] = useSearchParams();
  const state = params.get("state");
  const city = params.get("city");

  const [hospitals, setHospitals] = useState([]);

  useEffect(() => {
    fetch(
      `https://meddata-backend.onrender.com/data?state=${state}&city=${city}`
    )
      .then(res => res.json())
      .then(data => setHospitals(data));
  }, [state, city]);

  return (
    <div>
      <h1>
        {hospitals.length} medical centers available in {city?.toLowerCase()}
      </h1>

      {hospitals.map((h, i) => (
        <HospitalCard key={i} hospital={h} />
      ))}
    </div>
  );
}
