import React from "react";
import './styles/navbar.css';

function Footer() {

    return (
        <div className="footer-asa3d text-center">
            <footer className="footer mt-auto">
                <span>&copy; {new Date().getFullYear()} Asa3D Impresiones · Impresión 3D en Tolosa</span>
            </footer>
        </div>
    )
}

export default Footer;