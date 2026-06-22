/**
 * Componente Producto
 * 
 * se encarga de crear la tarjeta individual de producto.
 * Muestra la imagen, categoría, título, descripción, precio, stock y botón eliminar.
 */

import React from 'react';

/**
 * @param {Object} prod - Objeto producto con: id, nombre, descripcion, precio, categoria, imagen, stock
 * @param {Function} onEliminar -   se ejecuta al hacer click en eliminar
 */
export default function Producto({ prod, onEliminar }) {
  return (
    <div className="tarjeta-producto">
      <div className="tarjeta-imagen-wrapper">
        <img src={prod.imagen} alt={prod.nombre} className="tarjeta-img" />
        <span className="tarjeta-categoria">{prod.categoria}</span>
      </div>

      <div className="tarjeta-cuerpo">
        <h3 className="tarjeta-titulo">{prod.nombre}</h3>
        <p className="tarjeta-descripcion">{prod.descripcion}</p>

        <div className="tarjeta-detalles">
          <span className="tarjeta-precio">${prod.precio.toLocaleString('es-CL')}</span>
          <span className={`tarjeta-stock ${prod.stock === 0 ? 'sin-stock' : ''}`}>
            Stock: {prod.stock} unidades
          </span>
        </div>

        <button
          onClick={() => {
            if (window.confirm(`¿Realmente desea eliminar el producto "${prod.nombre}"?`)) {
              onEliminar(prod.id);
            }
          }}
          className="btn-eliminar"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
