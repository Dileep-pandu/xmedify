import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchSection() {
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://meddata-backend.onrender.com/states")
      .then(res => res.json())
      .then(data => setStates(data));
  }, []);

  useEffect(() => {
    if (state) {
      fetch(`https://meddata-backend.onrender.com/cities/${state}`)
        .then(res => res.json())
        .then(data => setCities(data));
    }
  }, [state]);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(`/search?state=${state}&city=${city}`);
  };

  return (
    <div className="container" style={{
      marginTop: "-40px",
      background: "white",
      padding: "30px",
      borderRadius: "10px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}>
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "20px" }}>
        
        <div id="state">
          <select onChange={(e)=>setState(e.target.value)}>
            <option>Select State</option>
            {states.map((s,i)=>(
              <option key={i} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div id="city">
          <select onChange={(e)=>setCity(e.target.value)}>
            <option>Select City</option>
            {cities.map((c,i)=>(
              <option key={i} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <button type="submit" id="searchBtn">Search</button>
      </form>
    </div>
  );
}
