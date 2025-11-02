import { useState } from "react";

function Calculadora() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [resultado, setResultado] = useState(0);

  const sumar = () => setResultado(Number(num1) + Number(num2));
  const restar = () => setResultado(Number(num1) - Number(num2));

  return (
    <div>
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />
      <div>
        <button onClick={sumar}>Sumar</button>
        <button onClick={restar}>Restar</button>
      </div>
      <p>Resultado: {resultado}</p>
    </div>
  );
}

export default Calculadora;
