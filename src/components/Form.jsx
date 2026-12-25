import React, { useState } from 'react';
import { createCustomOrderMessage, createWhatsAppLink } from '../services/sales';

const Formulario = () => {
    const [request, setRequest] = useState({
        name: '',
        email: '',
        details: '',
        dimensions: '',
        material: '',
        reference: '',
    });
    const [whatsAppLink, setWhatsAppLink] = useState('');

    const handleChange = ({ target }) => {
        setRequest((current) => ({ ...current, [target.name]: target.value }));
        setWhatsAppLink('');
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setWhatsAppLink(createWhatsAppLink(createCustomOrderMessage(request)));
    };

    return (
        <form className="custom-order-form" onSubmit={handleSubmit}>
            <div>
                <label htmlFor="request-name">Nombre:</label>
                <input id="request-name" className="form-control" type="text" name="name" value={request.name} onChange={handleChange} autoComplete="name" required />
            </div>
            <div>
                <label htmlFor="request-email">Correo electrónico:</label>
                <input id="request-email" className="form-control" type="email" name="email" value={request.email} onChange={handleChange} autoComplete="email" required />
            </div>
            <div>
                <label htmlFor="request-details">¿Qué te gustaría imprimir?</label>
                <textarea id="request-details" className="form-control" name="details" value={request.details} onChange={handleChange} minLength="10" required />
            </div>
            <div>
                <label htmlFor="request-dimensions">Medidas aproximadas (opcional):</label>
                <input id="request-dimensions" className="form-control" name="dimensions" value={request.dimensions} onChange={handleChange} placeholder="Ej.: 10 × 15 × 8 cm" />
            </div>
            <div>
                <label htmlFor="request-material">Material o color preferido (opcional):</label>
                <input id="request-material" className="form-control" name="material" value={request.material} onChange={handleChange} placeholder="PLA, PETG, color..." />
            </div>
            <div>
                <label htmlFor="request-reference">Enlace a una referencia (opcional):</label>
                <input id="request-reference" className="form-control" type="url" name="reference" value={request.reference} onChange={handleChange} placeholder="https://..." />
            </div>
            <button className="btn btn-primary-asa" type="submit">Preparar consulta</button>
            {whatsAppLink && (
                <p className="whatsapp-next-step" role="status">
                    Se preparó tu mensaje con los datos de la consulta.
                    {' '}<a href={whatsAppLink} target="_blank" rel="noreferrer">Abrir WhatsApp y enviar</a>
                </p>
            )}
        </form>
    );
};

export default Formulario;
