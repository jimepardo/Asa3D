import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { loadProductCatalog, PRODUCTS_UPDATED_EVENT } from "../services/productStore";

const CART_STORAGE_KEY = 'asa3d-cart-v1';

const readSavedCart = () => {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (!savedCart) {
        return [];
    }

    try {
        const cart = JSON.parse(savedCart);
        if (!Array.isArray(cart)) {
            throw new Error('El carrito guardado no tiene un formato válido.');
        }
        return cart;
    } catch (error) {
        console.error('No se pudo leer el carrito guardado:', error);
        return [];
    }
};

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(readSavedCart);
    const [products, setProducts] = useState([]);
    const [load, setLoad] = useState(true);
    const [error, setError] = useState(false);
    const [search, setSearch] = useState("");
    const [isCartOpen, setCartOpen] = useState(false);

    const loadProducts = async () => {
        setLoad(true);
        setError(false);
        try {
            const data = await loadProductCatalog();
            setProducts(data);
        } catch (err) {
            console.error('Error al cargar el catálogo de Asa3D:', err);
            setError(true);
            Swal.fire({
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

    useEffect(() => {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    }, [cartItems]);

    useEffect(() => {
        const updateProducts = (event) => setProducts(event.detail);
        window.addEventListener(PRODUCTS_UPDATED_EVENT, updateProducts);
        return () => window.removeEventListener(PRODUCTS_UPDATED_EVENT, updateProducts);
    }, []);

    const productsFiltered = products.filter((product) =>
        product?.name?.toLowerCase().includes(search.toLowerCase())
    );

    const addToCart = (product) => {
        const existingItem = cartItems.find((item) => item.id === product.id);
        const nextQuantity = (existingItem?.quantity || 0) + product.quantity;
        if (!product.madeToOrder && nextQuantity > Number(product.stock)) {
            toast.error(`No hay stock suficiente de ${product.name}.`);
            return;
        }

        setCartItems((items) => existingItem
            ? items.map((item) => item.id === product.id
                ? { ...item, quantity: nextQuantity }
                : item)
            : [...items, { ...product, quantity: product.quantity }]
        );
        toast.success(`${product.name} se agregó al carrito.`);
    };

    const deleteProduct = (product) => {
        setCartItems((items) => items
            .map((item) => item.id === product.id
                ? { ...item, quantity: item.quantity - 1 }
                : item)
            .filter((item) => item.quantity > 0)
        );
        toast.info(`${product.name} se quitó del carrito.`);
    };

    const emptyCart = () => {
        setCartItems([]);
        toast.info('El carrito se vació.');
    };

    return (
        <CartContext.Provider value={{
            cartItems,
            products,
            load,
            error,
            addToCart,
            deleteProduct,
            emptyCart,
            isCartOpen,
            setCartOpen,
            productsFiltered,
            search,
            setSearch,
            loadProducts,
        }}>
            {children}
        </CartContext.Provider>
    );
};
