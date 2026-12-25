import React from 'react';
import { NavLink } from 'react-router-dom';

const HowTo = () => (
    <main id="main-content-wrapper" className="content-page">
        <p className="eyebrow">Comprar en Asa3D</p>
        <h1>Cómo hacer tu pedido</h1>
        <ol className="how-to-steps">
            <li><strong>Elegí tus productos.</strong> Agregalos al carrito e indicá si preferís Correo Argentino o retirar en Tolosa.</li>
            <li><strong>Enviá el pedido por WhatsApp.</strong> Se abrirá un mensaje con el detalle y el subtotal. Podés completar tus datos y la dirección en el chat.</li>
            <li><strong>Confirmamos disponibilidad y envío.</strong> El costo de Correo Argentino se cotiza aparte; el subtotal del sitio no incluye el envío.</li>
            <li><strong>Pagá por transferencia.</strong> Te compartimos los datos de pago al confirmar el pedido. No transfieras hasta recibir la confirmación.</li>
            <li><strong>Coordinamos la entrega.</strong> Acordamos el envío o el retiro en Tolosa por WhatsApp.</li>
        </ol>
        <h2>Productos personalizados</h2>
        <p>Contanos qué querés imprimir, las medidas aproximadas, el material o color que preferís y compartí un enlace a una imagen de referencia si tenés uno. Revisamos la idea y te pasamos una cotización antes de empezar.</p>
        <h2>Materiales y producción</h2>
        <p>El material, los colores disponibles, las medidas y el tiempo de producción pueden variar según el diseño. Consultá la ficha del producto o escribinos para confirmar esos datos antes de realizar la transferencia.</p>
        <NavLink className="btn btn-primary-asa" to="/products">Ir al catálogo</NavLink>
    </main>
);

export default HowTo;
