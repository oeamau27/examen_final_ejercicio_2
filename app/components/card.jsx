export default function Card({ titulo, descripcion, color }) {
  return (
    <div style={{
      background: color || "#1a1a1a",   // <-- si no mandas color usa gris oscuro
      padding: "18px",
      borderRadius: "14px",
      marginBottom: "12px",
      boxShadow: "0px 0px 10px rgba(0,0,0,0.3)"
    }}>
      <h2 style={{margin:0}}>{titulo}</h2>
      <p>{descripcion}</p>
    </div>
  );
}
