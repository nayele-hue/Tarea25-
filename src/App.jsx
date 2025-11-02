import Saludo from "./Saludo";
import ListaNombres from "./ListaNombres";
import FormularioBasico from "./FormularioBasico";
import EntradaTiempoReal from "./EntradaTiempoReal";
import Calculadora from "./Calculadora";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Guía de Componentes Básicos con React</h1>

      {/* Ejercicio 1 */}
      <h2>1. Componente con props</h2>
      <Saludo name="Nayele" />

      {/* Ejercicio 2 */}
      <h2>2. Renderización de listas</h2>
      <ListaNombres nombres={["Carlos", "Adriana", "Nayele", "Patricia"]} />

      {/* Ejercicio 3 */}
      <h2>3. Formulario básico</h2>
      <FormularioBasico />

      {/* Ejercicio 4 */}
      <h2>4. Entrada en tiempo real</h2>
      <EntradaTiempoReal />

      {/* Ejercicio 5 */}
      <h2>5. Calculadora básica</h2>
      <Calculadora />
    </div>
  );
}

export default App;
