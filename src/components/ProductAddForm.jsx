import React from 'react';
import ProductForm from './ProductForm';

function ProductAddForm({ onAdd }) {
    return <ProductForm onSave={onAdd} buttonLabel="Agregar producto" />;
}

export default ProductAddForm;
