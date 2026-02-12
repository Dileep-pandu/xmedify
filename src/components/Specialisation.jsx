export default function Specialisation() {
  const items = [
    "Dentist", "Cardiology", "Orthopedic",
    "Neurology", "Pediatrics", "Dermatology"
  ];

  return (
    <div className="section container">
      <h2>Find By Specialisation</h2>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
        gap: "20px",
        marginTop: "20px"
      }}>
        {items.map((item,i)=>(
          <div key={i} style={{
            background:"white",
            padding:"20px",
            textAlign:"center",
            borderRadius:"10px"
          }}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
