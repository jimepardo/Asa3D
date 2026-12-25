import React, { useEffect, useState } from 'react';
import { PRODUCT_PLACEHOLDER_IMAGE } from '../utils/productImage';

const emptyProduct = {
    name: '',
    category: '',
    subcategory: '',
    price: '',
    stock: '0',
    quantity: 0,
    description: '',
    material: '',
    colors: '',
    dimensions: '',
    productionTime: '',
    madeToOrder: false,
    img: '',
};

function ProductForm({ initialProduct, onSave, buttonLabel }) {
    const [product, setProduct] = useState(initialProduct || emptyProduct);
    const [stockError, setStockError] = useState('');

    useEffect(() => {
        setProduct(initialProduct || emptyProduct);
    }, [initialProduct]);

    const handleChange = ({ target }) => {
        const { name, value, type, checked } = target;
        setProduct((current) => ({
            ...current,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const stock = Number(product.stock);
        if (stock <= 0 && !product.madeToOrder) {
            setStockError('Ingresá stock disponible o marcá que se fabrica a pedido.');
            return;
        }

        setStockError('');
        const saved = await onSave({
            ...product,
            price: Number(product.price),
            stock,
            quantity: 0,
            img: product.img.trim() || PRODUCT_PLACEHOLDER_IMAGE,
        });
        if (saved && !initialProduct) {
            setProduct(emptyProduct);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="product-form">
            {initialProduct?.id && (
                <div>
                    <label htmlFor="product-id">ID:</label>
                    <input id="product-id" className="form-control" value={initialProduct.id} disabled />
                </div>
            )}
            <div>
                <label htmlFor="product-name">Nombre:</label>
                <input id="product-name" className="form-control" name="name" value={product.name || ''} onChange={handleChange} required />
            </div>
            <div>
                <label htmlFor="product-category">Categoría:</label>
                <input id="product-category" className="form-control" name="category" list="product-categories" value={product.category || ''} onChange={handleChange} required />
                <datalist id="product-categories">
                    <option value="Hogar y decoración" />
                    <option value="Organización" />
                    <option value="Accesorios" />
                    <option value="Personalizados" />
                </datalist>
            </div>
            <div>
                <label htmlFor="product-subcategory">Subcategoría:</label>
                <input id="product-subcategory" className="form-control" name="subcategory" value={product.subcategory || ''} onChange={handleChange} />
            </div>
            <div>
                <label htmlFor="product-price">Precio (ARS):</label>
                <input id="product-price" className="form-control" type="number" name="price" value={product.price ?? ''} onChange={handleChange} required min="1" step="1" />
            </div>
            <div>
                <label htmlFor="product-stock">Unidades disponibles:</label>
                <input id="product-stock" className="form-control" type="number" name="stock" value={product.stock ?? '0'} onChange={handleChange} min="0" step="1" required />
                {stockError && <p className="form-error" role="alert">{stockError}</p>}
            </div>
            <div>
                <label htmlFor="product-material">Material:</label>
                <input id="product-material" className="form-control" name="material" value={product.material || ''} onChange={handleChange} placeholder="PLA, PETG, TPU..." />
            </div>
            <div>
                <label htmlFor="product-colors">Colores disponibles:</label>
                <input id="product-colors" className="form-control" name="colors" value={product.colors || ''} onChange={handleChange} placeholder="Separados por coma" />
            </div>
            <div>
                <label htmlFor="product-dimensions">Medidas:</label>
                <input id="product-dimensions" className="form-control" name="dimensions" value={product.dimensions || ''} onChange={handleChange} />
            </div>
            <div>
                <label htmlFor="product-production-time">Tiempo de producción:</label>
                <input id="product-production-time" className="form-control" name="productionTime" value={product.productionTime || ''} onChange={handleChange} placeholder="Ej.: 2 a 4 días hábiles" />
            </div>
            <div className="form-check">
                <input id="product-made-to-order" className="form-check-input" type="checkbox" name="madeToOrder" checked={Boolean(product.madeToOrder)} onChange={handleChange} />
                <label className="form-check-label" htmlFor="product-made-to-order">Se fabrica a pedido</label>
            </div>
            <div>
                <label htmlFor="product-description">Descripción:</label>
                <textarea id="product-description" className="form-control" name="description" value={product.description || ''} onChange={handleChange} required minLength="10" />
            </div>
            <div>
                <label htmlFor="product-image">URL de imagen (opcional):</label>
                <input id="product-image" className="form-control" type="url" name="img" value={product.img || ''} onChange={handleChange} />
            </div>
            <button className="btn btnSession" type="submit">{buttonLabel}</button>
        </form>
    );
}

export default ProductForm;
