/**
 * Componente Productos
 * - Formulario para registrar nuevos productos
 * - Catálogo que muestra todos los productos registrados
 */

import React, { useState } from 'react';
import Producto from './Producto';

/**
 * @param {Array} productos 
 * @param {Function} setProductos 
 */
export default function Productos({ productos, setProductos }) {
  //Formulario para registrar nuevos productos
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState('');
  const [categoria, setCategoria] = useState('Periféricos');
  const [imagen, setImagen] = useState('');
  const [stock, setStock] = useState('');
  const [error, setError] = useState('');

  /**
   * Maneja el cambio de imagen del producto
   * Valida que no supere 2MB
   */
  const handleImagenChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const limiteMaximo = 2 * 1024 * 1024; // 2MB
    if (file.size > limiteMaximo) {
      setError('La imagen supera el tamaño permitido de 2MB.');
      setImagen('');
      e.target.value = null;
    } else {
      setError('');
      const reader = new FileReader();
      reader.onloadend = () => setImagen(reader.result);
      reader.readAsDataURL(file);
    }
  };

  /**
   * Maneja el envío del formulario
   * - Valida que todos los campos estén completos
   * - Valida que el stock sea un número válido
   * - Crea un nuevo producto con id único (usando timestamp)
   * - Añade el producto al array de productos
   * - Limpia el formulario después de guardar
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!descripcion.trim()) { setError('El campo Descripción no puede quedar vacío.'); return; }
    const stockNumerico = parseInt(stock);
    if (isNaN(stockNumerico) || stockNumerico < 0) { setError('El Stock debe ser un número mayor o igual a 0.'); return; }
    if (!nombre.trim() || !precio || !imagen) { setError('Por favor, completa todos los campos del formulario.'); return; }

    const nuevoProducto = { id: Date.now(), nombre, descripcion, precio: parseFloat(precio), categoria, imagen, stock: stockNumerico };
    setProductos(prev => [...prev, nuevoProducto]);

    setNombre(''); setDescripcion(''); setPrecio(''); setCategoria('Periféricos'); setImagen(''); setStock(''); setError('');
    const fileInput = document.getElementById('input-file'); if (fileInput) fileInput.value = null;
  };

  /**
   * Elimina un producto del catálogo por su id
   */
  const handleEliminar = (id) => setProductos(prev => prev.filter(p => p.id !== id));

  return (
    <>
      {/*Formulario para registrar nuevos productos */}
      <section className="formulario-seccion">
        <h2>Registrar Nuevo Producto</h2>
        {error && <div className="alert-error">{error}</div>}
        <form onSubmit={handleSubmit} className="formulario-controlado">
          <div className="form-group">
            <label>Nombre del Producto</label>
            <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej. Mouse Logitech G502" />
          </div>

          <div className="form-group">
            <label>Categoría</label>
            <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
              <option value="Periféricos">Periféricos</option>
              <option value="Monitores">Monitores</option>
              <option value="Componentes">Componentes</option>
              <option value="Audio">Audio</option>
            </select>
          </div>

          <div className="form-group">
            <label>Precio ($)</label>
            <input type="number" value={precio} onChange={(e) => setPrecio(e.target.value)} placeholder="Ej. 29990" />
          </div>

          <div className="form-group">
            <label>Stock Disponible</label>
            <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} placeholder="Ej. 15" />
          </div>

          <div className="form-group">
            <label>Imagen del Producto (Máx 2MB)</label>
            <input id="input-file" type="file" accept="image/*" onChange={handleImagenChange} />
          </div>

          <div className="form-group">
            <label>Descripción</label>
            <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} placeholder="Escribe los detalles..." rows="4"></textarea>
          </div>

          <button type="submit" className="btn-guardar">Guardar Producto</button>
        </form>
      </section>

      {/* Catálogo con todos los productos registrados */}
      <section className="vitrina-seccion">
        <h2>Catálogo de Productos</h2>
        {productos.length === 0 ? (
          <p className="sin-productos">No hay productos registrados en la tienda.</p>
        ) : (
          <div className="productos-grid">
            {productos.map(p => (
              <Producto key={p.id} prod={p} onEliminar={handleEliminar} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
