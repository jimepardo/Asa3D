import React, { createContext, useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { loadProductCatalog, saveProductCatalog } from '../services/productStore';

export const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [load, setLoad] = useState(true);
    const [error, setError] = useState(false);
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(null);
    const [openEditor, setOpenEditor] = useState(false);

    const loadProducts = async () => {
        setLoad(true);
        setError(false);
        try {
            setProducts(await loadProductCatalog());
        } catch (err) {
            console.error('Error al cargar el catálogo para administración:', err);
            setError(true);
            await Swal.fire({
                title: "Error",
                text: "No se pudo cargar el catálogo. Inténtalo de nuevo.",
                icon: "error"
            });
        } finally {
            setLoad(false);
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    const addProduct = async (product) => {
        try {
            const currentProducts = await loadProductCatalog();
            saveProductCatalog([
                ...currentProducts,
                { ...product, id: crypto.randomUUID(), quantity: 0 }
            ]);
            setProducts(await loadProductCatalog());
            setOpen(false);
            await Swal.fire({
                title: `${product.name} añadido`,
                text: "Producto agregado correctamente.",
                icon: "success"
            });
            return true;
        } catch (err) {
            console.error('Error al agregar producto:', err);
            await Swal.fire({
                title: "Error",
                text: "No se pudo agregar el producto al catálogo.",
                icon: "error"
            });
            return false;
        }
    };

    const editProduct = async (product) => {
        try {
            const currentProducts = await loadProductCatalog();
            saveProductCatalog(currentProducts.map((item) =>
                item.id === product.id ? product : item
            ));
            setProducts(await loadProductCatalog());
            setOpenEditor(false);
            setSelected(null);
            await Swal.fire({
                title: `${product.name} actualizado`,
                text: "Los cambios se guardaron en este navegador.",
                icon: "success"
            });
            return true;
        } catch (err) {
            console.error('Error al editar producto:', err);
            await Swal.fire({
                title: "Error",
                text: "No se pudo actualizar el producto.",
                icon: "error"
            });
            return false;
        }
    };

    const deleteProduct = async (id) => {
        const result = await Swal.fire({
            title: "¿Eliminar este producto?",
            text: "Esta acción no se puede deshacer.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar"
        });

        if (!result.isConfirmed) {
            return;
        }

        try {
            const currentProducts = await loadProductCatalog();
            saveProductCatalog(currentProducts.filter((product) => product.id !== id));
            setProducts(await loadProductCatalog());
            await Swal.fire({
                title: "Producto eliminado",
                text: "El producto se quitó del catálogo de este navegador.",
                icon: "success"
            });
        } catch (err) {
            console.error('Error al eliminar producto:', err);
            await Swal.fire({
                title: "Error",
                text: "No se pudo eliminar el producto.",
                icon: "error"
            });
        }
    };

    return (
        <AdminContext.Provider value={{
            products,
            load,
            error,
            open,
            setOpen,
            selected,
            setSelected,
            openEditor,
            setOpenEditor,
            addProduct,
            editProduct,
            deleteProduct
        }}>
            {children}
        </AdminContext.Provider>
    );
};

export default AdminContext;
