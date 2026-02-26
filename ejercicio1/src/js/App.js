import './App.css';
import MiLista from './MiLista';

function App() {
  return (
    <div className="App">
      <h1>Hola mundo</h1>
      <h2>Este es mi primer componente React</h2>
      <div className='parrafo'>
        <p>Bienvenido a mi aplicación, esto fue creado con Javascript en React</p>
        <MiLista titulo="Clientes" nombre1="Santiago" nombre2="Mateo" nombre3="Micaela" nombre4="Fabian"/>
        <MiLista titulo="Amigos" nombre1="Ana" nombre2="Juan" nombre3="Pedro" nombre4="María"/>
        <MiLista titulo="Familiares" nombre1="Alberto" nombre2="Alejandro" nombre3="Luis" nombre4="Carlota"/>
      </div>
    </div>
  );
}

export default App;
