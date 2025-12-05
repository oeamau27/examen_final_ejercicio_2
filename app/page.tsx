import Card from "./components/card";

export default function Home() {

  return (
    <main style={{background:"#1C1C1E", minHeight:"100vh", padding:"25px"}}>

      <p style={{color:"#9A9A9A", fontSize:"12px"}}>info</p>
      <h1 style={{color:"white", marginBottom:"0"}}>Exercícios</h1>
      <p style={{color:"#9A9A9A", fontSize:"12px", marginBottom:"25px"}}>item</p>

      <Card 
        img="https://i.imgur.com/4a7X6jE.jpeg"
        titulo="Puxada frontal"
        descripcion="3 séries x 12 repetições"
      />

      <Card 
        img="https://i.imgur.com/5N9o7kf.jpeg"
        titulo="Remada curvada"
        descripcion="3 séries x 12 repetições"
      />

      <Card 
        img="https://i.imgur.com/7PO6qyh.jpeg"
        titulo="Remada unilateral"
        descripcion="3 séries x 12 repetições"
      />

      <Card 
        img="https://i.imgur.com/4vEzp7m.jpeg"
        titulo="Levantamento terra"
        descripcion="3 séries x 12 repetições"
      />

    </main>
  );
}
