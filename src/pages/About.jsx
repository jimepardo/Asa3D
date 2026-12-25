import React from 'react';
import { createWhatsAppLink } from '../services/sales';

const About = () => (
    <main id="main-content-wrapper" className="content-page">
        <p className="eyebrow">Quiénes somos</p>
        <h1>Acerca de Asa3D</h1>
        <p>En Asa3D transformamos ideas en objetos mediante impresión 3D. Creamos piezas funcionales y decorativas, y también trabajamos en proyectos personalizados.</p>
        <h2>Diseño a tu medida</h2>
        <p>Podés elegir un producto del catálogo o consultarnos por una pieza propia. Revisamos juntos el diseño, el material, las medidas, los colores, el costo y el tiempo de producción antes de confirmar el trabajo.</p>
        <h2>Entrega y contacto</h2>
        <p>Estamos en Tolosa. Coordinamos retiros por WhatsApp y realizamos envíos por Correo Argentino. Los pedidos se abonan por transferencia bancaria; el envío y el total final se confirman antes de cerrar la compra.</p>
        <a className="btn btn-primary-asa" href={createWhatsAppLink('Hola Asa3D, quisiera hacer una consulta.') } target="_blank" rel="noreferrer">Escribir por WhatsApp</a>
    </main>
);

export default About;
