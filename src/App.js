import React, { useState } from 'react';
import './App.css'; // importar estilos
import Productos from './components/Productos'; // importar componente de productos

function App() {
  const [productos, setProductos] = useState([
    {
      id: 1,
      nombre: 'Teclado Mecánico RGB',
      descripcion: 'Teclado con switches red, ideal para gaming y programación con retroiluminación personalizada.',
      precio: 49990,
      categoria: 'Periféricos',
      imagen: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500',
      stock: 15
    },
    {
      id: 2,
      nombre: 'Monitor Gamer 24"',
      descripcion: 'Monitor Full HD con tasa de refresco de 144Hz y 1ms de respuesta.',
      precio: 129990,
      categoria: 'Monitores',
      imagen: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
      stock: 8
    }
  ]);

  return (
    <div className="tienda-container">
      <header className="tienda-header">
        <h1>Compumaster 9999 Store</h1>
        <div className="contador-productos">
          <span>Productos Registrados: <strong>{productos.length}</strong></span>
        </div>
      </header>

      <main className="tienda-layout">
        <Productos productos={productos} setProductos={setProductos} />
      </main>
    </div>
  );
}

export default App;