import React from 'react';
import ProductForm from './ProductForm';

function ProductEditForm({ selectedProduct, onEdit }) {
    return <ProductForm initialProduct={selectedProduct} onSave={onEdit} buttonLabel="Guardar cambios" />;
}

export default ProductEditForm;
