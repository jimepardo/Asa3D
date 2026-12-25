import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { FiChevronRight } from "react-icons/fi";
import { CartContext } from '../context/CartContext';
import Product from '../components/Product';
import loading from '../assets/loading.gif';
import logo from '../assets/logo.svg';

const Home = () => {
    const { load, error, products } = useContext(CartContext);
    const featuredProducts = [...products]
        .sort((first, second) => Number(second.stock) - Number(first.stock))
        .slice(0, 4);

    return (
        <main id="main-content-wrapper">
            <div className="home-container">
                <section className="hero-section">
                    <img src={logo} alt="Asa3D Impresiones" className="hero-logo" />
                    <p className="eyebrow">Diseño · Tecnología · Creatividad</p>
                    <h1>Ideas que toman forma</h1>
                    <p className="hero-copy">Objetos impresos en 3D para tu día a día. Elegí del catálogo o contanos qué te gustaría crear.</p>
                    <div className="hero-actions">
                        <NavLink className="btn btn-primary-asa" to="/products">Explorar catálogo <FiChevronRight /></NavLink>
                        <NavLink className="btn btn-outline-asa" to="/contact">Pedir una impresión a medida</NavLink>
                    </div>
                </section>

                <section className="sales-highlights" aria-label="Información de compra">
                    <div><strong>Diseños a pedido</strong><span>Colores y medidas a consultar</span></div>
                    <div><strong>Pago por transferencia</strong><span>Confirmación personalizada por WhatsApp</span></div>
                    <div><strong>Envíos y retiro</strong><span>Correo Argentino o retiro en Tolosa</span></div>
                </section>

                <section className="featured-section">
                    <div className="section-heading">
                        <div><p className="eyebrow">Descubrí Asa3D</p><h2>Del catálogo</h2></div>
                        <NavLink className="icon-link" to="/products">Ver todos <FiChevronRight /></NavLink>
                    </div>
                    {load ? <img className="loading" src={loading} alt="Cargando productos" /> : error ? (
                        <p className="catalog-error" role="alert">No se pudo cargar el catálogo. Volvé a intentarlo más tarde.</p>
                    ) : featuredProducts.length > 0 ? (
                        <div className="row justify-content-center g-4">
                            {featuredProducts.map((product) => <Product key={product.id} product={product} />)}
                        </div>
                    ) : <p className="catalog-error">Todavía no hay productos cargados.</p>}
                </section>

                <section className="custom-cta">
                    <div>
                        <p className="eyebrow">¿Tenés un proyecto?</p>
                        <h2>Hacemos realidad tu idea</h2>
                        <p>Contanos las medidas, el uso y los detalles que tenés en mente. Te respondemos con una cotización y un plazo estimado.</p>
                    </div>
                    <NavLink className="btn btn-primary-asa" to="/contact">Solicitar cotización <FiChevronRight /></NavLink>
                </section>
            </div>
        </main>
    );
};

export default Home;
