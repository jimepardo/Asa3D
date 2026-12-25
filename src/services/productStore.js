const STORAGE_KEY = 'asa3d-products-v1';
export const PRODUCTS_UPDATED_EVENT = 'asa3d:products-updated';

export const loadProductCatalog = async () => {
    const savedCatalog = localStorage.getItem(STORAGE_KEY);
    if (savedCatalog !== null) {
        const products = JSON.parse(savedCatalog);
        if (!Array.isArray(products)) {
            throw new Error('El catálogo guardado no tiene un formato válido.');
        }
        return products;
    }

    const response = await fetch('/data/data.json');
    if (!response.ok) {
        throw new Error(`No se pudo cargar el catálogo (${response.status}).`);
    }

    const products = await response.json();
    if (!Array.isArray(products)) {
        throw new Error('El catálogo inicial no tiene un formato válido.');
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    return products;
};

export const saveProductCatalog = (products) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    window.dispatchEvent(new CustomEvent(PRODUCTS_UPDATED_EVENT, { detail: products }));
};
