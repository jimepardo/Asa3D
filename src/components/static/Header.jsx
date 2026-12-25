import React, { useContext, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Collapse } from "bootstrap/dist/js/bootstrap.bundle.min";
import logo from "../../assets/logo.svg";
import Cart from "../Cart";
import "./styles/navbar.css";
import { CartContext } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { FaRightToBracket, FaRightFromBracket, FaCartShopping } from "react-icons/fa6";

function Header() {
    const { setCartOpen, cartItems } = useContext(CartContext);
    const { isLoggedIn, userInfo, logout } = useAuth();
    const isAdmin = isLoggedIn && userInfo?.role === "admin";

    useEffect(() => {
        const navbarCollapse = document.getElementById('navbarCollapse');
        if (navbarCollapse) {
            new Collapse(navbarCollapse, { toggle: false });
        }
    }, []);

    const closeMobileMenu = () => {
        const navbarCollapse = document.getElementById('navbarCollapse');
        if (navbarCollapse?.classList.contains('show')) {
            const collapse = Collapse.getInstance(navbarCollapse) || new Collapse(navbarCollapse, { toggle: false });
            collapse.hide();
        }
    };

    return (
        <header>
            <nav className="navbar navbar-expand-lg fixed-top">
                <div className="container-fluid">
                    <NavLink className="navbar-brand" to="/">
                        <img className="imgLogo" src={logo} alt="Asa3D Impresiones" />
                    </NavLink>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="false" aria-label="Abrir menú">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="navbar-collapse collapse" id="navbarCollapse">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                            {isAdmin ? (
                                <li className="nav-item">
                                    <NavLink className="link nav-link" to="/admin" onClick={closeMobileMenu}>PANEL ADMINISTRATIVO</NavLink>
                                </li>
                            ) : (
                                <>
                                    <li className="nav-item"><NavLink className="link nav-link" to="/" onClick={closeMobileMenu}>INICIO</NavLink></li>
                                    <li className="nav-item"><NavLink className="link nav-link" to="/products" onClick={closeMobileMenu}>CATÁLOGO</NavLink></li>
                                    <li className="nav-item"><NavLink className="link nav-link" to="/howto" onClick={closeMobileMenu}>CÓMO COMPRAR</NavLink></li>
                                    <li className="nav-item"><NavLink className="link nav-link" to="/contact" onClick={closeMobileMenu}>PERSONALIZADOS</NavLink></li>
                                    <li className="nav-item"><NavLink className="link nav-link" to="/about" onClick={closeMobileMenu}>NOSOTROS</NavLink></li>
                                    <li className="nav-item"><NavLink className="link nav-link" to="/contact" onClick={closeMobileMenu}>CONTACTO</NavLink></li>
                                    <li className="cartNav nav-item">
                                        <button className="btnCart btn-link nav-link" onClick={() => setCartOpen(true)} aria-label={`Abrir carrito, ${cartItems.length} productos`}><FaCartShopping />{cartItems.length > 0 && <span className="cart-count">{cartItems.length}</span>}</button>
                                        <Cart onClose={() => setCartOpen(false)} />
                                    </li>
                                </>
                            )}
                            <li className="nav-item">
                                {isLoggedIn ? (
                                    <div className="d-flex align-items-center">
                                        <span className="nav-link user-name">{isAdmin ? 'Admin' : userInfo?.name}</span>
                                        <button type="button" className="btn btn-sm btnSession" onClick={logout}>
                                            <FaRightFromBracket className="icon-asa3d" /> Salir
                                        </button>
                                    </div>
                                ) : (
                                    <NavLink to="/login" className="btn btn-sm btnSession login-link" onClick={closeMobileMenu}>
                                        <FaRightToBracket className="icon-asa3d" /> Iniciar sesión
                                    </NavLink>
                                )}
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}

export default Header;
