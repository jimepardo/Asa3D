import React, { useContext, useState } from 'react';
import './styles/Style.css';
import { CartContext } from '../context/CartContext';
import { createOrderMessage, createWhatsAppLink, formatCurrency } from '../services/sales';

const Cart = ({ onClose }) => {

    const { emptyCart, cartItems, isCartOpen, deleteProduct } = useContext(CartContext);
    const [deliveryMethod, setDeliveryMethod] = useState('correo');
    const total = cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

    return (
        <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`} >
            <div className='cart-header'>
                <h2 style={{ color: 'black' }}>Tu pedido</h2>
                <button type="button" onClick={onClose} className='close-button' aria-label="Cerrar carrito">✕</button>
            </div>
            <div className='cart-content'>
                {cartItems.length === 0 ?
                    (<p style={{ color: 'black' }}>Tu carrito está vacío.</p>) :
                    (<>
                        <ul className='cart-items'>
                            {cartItems.map((item) => (
                                <li key={item.id} className='text-dark cart-item'>
                                    <span>{item.name} - {formatCurrency(item.price)} - Cantidad: {item.quantity}</span>
                                    <button className='cart-remove' aria-label={`Quitar una unidad de ${item.name}`} onClick={() => deleteProduct(item)}>−</button>
                                </li>
                            ))}
                        </ul>
                        <button className='btn btn-emp' onClick={emptyCart}>Vaciar carrito</button>
                        <div className='cart-footer'>
                            <p style={{ color: '#261b36' }}>Subtotal de productos: {formatCurrency(total)}</p>
                            <label htmlFor="delivery-method">Forma de entrega:</label>
                            <select id="delivery-method" className="form-select mb-3" value={deliveryMethod} onChange={(event) => setDeliveryMethod(event.target.value)}>
                                <option value="correo">Envío por Correo Argentino</option>
                                <option value="retiro">Retiro coordinado en Tolosa</option>
                            </select>
                            <p className="cart-note">Pago por transferencia. El envío se cotiza por WhatsApp; no está incluido en el subtotal.</p>
                            <a
                                className='btn btn-fin'
                                href={createWhatsAppLink(createOrderMessage(cartItems, deliveryMethod))}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Confirmar pedido por WhatsApp
                            </a>
                        </div>
                    </>
                    )}
            </div>
        </div>
    );
};

export default Cart;