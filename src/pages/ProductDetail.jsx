import React, { useCallback, useContext, useEffect, useState } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import Breadcrumb from '../components/Breadcrumb';
import { HiMinusSm, HiPlusSm } from 'react-icons/hi';
import { formatCurrency } from '../services/sales';
import { PRODUCT_PLACEHOLDER_IMAGE } from '../utils/productImage';

const ProductDetail = () => {
    const { id } = useParams();
    const { products, load, addToCart } = useContext(CartContext);
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(0);

    useEffect(() => {
        if (load) {
            return;
        }
        const foundProduct = products.find((item) => String(item.id) === id);
        setProduct(foundProduct || null);
        setQuantity(0);
    }, [id, products, load]);

    const increase = useCallback(() => {
        const limit = product?.madeToOrder ? 99 : Number(product?.stock);
        if (product && quantity < limit) {
            setQuantity((current) => current + 1);
        }
    }, [quantity, product]);

    const decrease = useCallback(() => {
        setQuantity((current) => Math.max(0, current - 1));
    }, []);

    if (load) {
        return <div id="main-content-wrapper" className="text-center p-5">Cargando producto...</div>;
    }

    if (!product) {
        return (
            <div id='main-content-wrapper' className="text-center p-5">
                <h1>Producto no encontrado</h1>
                <NavLink to="/products" className="btn btn-seem">Volver al catálogo</NavLink>
            </div>
        );
    }

    const isAvailable = product.madeToOrder || Number(product.stock) > 0;
    const canOrder = product.madeToOrder ? quantity < 99 : quantity < Number(product.stock);

    return (
        <div id='main-content-wrapper'>
            <div className="product-detail-wrapper">
                <Breadcrumb category={product.category} subcategory={product.subcategory} productName={product.name} />
                <section className="product-detail">
                    <img className="product-detail-image" src={product.img || PRODUCT_PLACEHOLDER_IMAGE} alt={product.name} />
                    <div>
                        <p className="eyebrow">{product.category}</p>
                        <h1>{product.name}</h1>
                        <p className="product-detail-description">{product.description}</p>
                        <p className="product-detail-price">{formatCurrency(product.price)}</p>
                        <ul className="product-specs">
                            {product.material && <li><strong>Material:</strong> {product.material}</li>}
                            {product.colors && <li><strong>Colores:</strong> {product.colors}</li>}
                            {product.dimensions && <li><strong>Medidas:</strong> {product.dimensions}</li>}
                            {product.productionTime && <li><strong>Producción:</strong> {product.productionTime}</li>}
                            <li><strong>Disponibilidad:</strong> {product.madeToOrder ? 'Se fabrica a pedido' : `${product.stock} unidades`}</li>
                        </ul>
                        {isAvailable ? (
                            <>
                                <div className='quantity-container'>
                                    <button type="button" onClick={decrease} className='qtyButton' disabled={quantity === 0} aria-label="Quitar una unidad"><HiMinusSm /></button>
                                    <span>{quantity}</span>
                                    <button type="button" onClick={increase} className='qtyButton' disabled={!canOrder} aria-label="Agregar una unidad"><HiPlusSm /></button>
                                </div>
                                <button className='btn btn-add' disabled={quantity === 0} onClick={() => addToCart({ ...product, quantity })}>Agregar al carrito</button>
                            </>
                        ) : (
                            <p className="product-unavailable">Sin stock disponible</p>
                        )}
                        <p className="sales-note">Pago por transferencia. Envío por Correo Argentino o retiro coordinado en Tolosa.</p>
                        <NavLink className='btn btn-seem mt-3' to="/products">Volver al catálogo</NavLink>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default ProductDetail;
