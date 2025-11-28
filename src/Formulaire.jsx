import { useState } from "react";

function Formulaire() {
  const [nom, setNom] = useState("");

  const handleClick = () => {
    alert("Bonjour, " + nom + " !");
  };

  return (
    <div>
      <input 
        type="text" 
        placeholder="Entrez votre nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />
      <button onClick={handleClick}>Afficher</button>
    </div>
  );
}

export default Formulaire;
