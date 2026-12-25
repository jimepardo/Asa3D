import React, { useCallback, useContext, useState } from 'react';
import './styles/Product.css';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { HiPlusSm, HiMinusSm } from "react-icons/hi";
import { formatCurrency } from '../services/sales';
import { PRODUCT_PLACEHOLDER_IMAGE } from '../utils/productImage';

const Product = ({ product }) => {
    const { addToCart } = useContext(CartContext);
    const [quantity, setQuantity] = useState(0);
    const isAvailable = product.madeToOrder || Number(product.stock) > 0;
    const quantityLimit = product.madeToOrder ? 99 : Number(product.stock);

    const increase = useCallback(() => {
        if (quantity < quantityLimit) {
            setQuantity((current) => current + 1);
        }
    }, [quantity, quantityLimit]);

    const decrease = useCallback(() => {
        setQuantity((current) => Math.max(0, current - 1));
    }, []);

    return (
        <div className='col'>
            <section className='card'>
                <div className='card-img-top imgContainer'>
                    <img src={product.img || PRODUCT_PLACEHOLDER_IMAGE} alt={product.name} className='imagen' />
                </div>
                <h3 className='card-title product-name'>{product.name}</h3>
                <p className='product-price'>{formatCurrency(product.price)}</p>
                <p className='product-stock'>
                    {product.madeToOrder ? 'Se fabrica a pedido' : `Stock: ${product.stock}`}
                </p>
                {product.material && <p className="product-material">Material: {product.material}</p>}
                {isAvailable ? (
                    <>
                        <div className='quantity-container'>
                            <button type="button" onClick={decrease} className='qtyButton' disabled={quantity === 0} aria-label="Quitar una unidad"><HiMinusSm /></button>
                            <span>{quantity}</span>
                            <button type="button" onClick={increase} className='qtyButton' disabled={quantity >= quantityLimit} aria-label="Agregar una unidad"><HiPlusSm /></button>
                        </div>
                        <div className='d-inline-flex gap-1'>
                            <button className='btn btn-add' disabled={quantity === 0} onClick={() => addToCart({ ...product, quantity })}>Agregar</button>
                            <Link role='button' className='btn btn-seem' to={`/product/${product.id}`}>Ver más</Link>
                        </div>
                    </>
                ) : (
                    <p className="product-unavailable">Sin stock disponible</p>
                )}
            </section>
        </div>
    );
};

export default Product;
