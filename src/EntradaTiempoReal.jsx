import { useState } from "react";

function EntradaTiempoReal() {
  const [texto, setTexto] = useState("");

  return (
    <div>
      <input
        type="text"
        placeholder="Escribe algo..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <p>Lo que escribes: {texto}</p>
    </div>
  );
}

export default EntradaTiempoReal;
