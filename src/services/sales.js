export const WHATSAPP_NUMBER = '5492214550481';

export const formatCurrency = (amount) => new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
}).format(Number(amount) || 0);

export const createWhatsAppLink = (message) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const createOrderMessage = (items, deliveryMethod) => {
    const lines = items.map(({ name, quantity, price }) =>
        `- ${name} x${quantity}: ${formatCurrency(price * quantity)}`
    );
    const total = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
    const delivery = deliveryMethod === 'correo'
        ? 'Envío por Correo Argentino (cotizar envío)'
        : 'Retiro coordinado en Tolosa';

    return [
        'Hola Asa3D, quiero consultar por este pedido:',
        ...lines,
        `Subtotal de productos: ${formatCurrency(total)}`,
        `Entrega: ${delivery}`,
        'Pago: transferencia bancaria.',
        'Por favor, confirmen disponibilidad, costo final del envío (si corresponde) y los datos para transferir.',
    ].join('\n');
};

export const createCustomOrderMessage = ({ name, email, details, dimensions, material, reference }) => [
    'Hola Asa3D, quiero solicitar una cotización para una impresión 3D personalizada.',
    `Nombre: ${name}`,
    `Email: ${email}`,
    `Idea/detalles: ${details}`,
    dimensions && `Medidas aproximadas: ${dimensions}`,
    material && `Material preferido: ${material}`,
    reference && `Enlace de referencia: ${reference}`,
    'Quedo a la espera de una cotización y tiempo estimado.',
].filter(Boolean).join('\n');
