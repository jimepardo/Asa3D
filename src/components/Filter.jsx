import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { slugify } from '../utils/slugify';
import './styles/Filter.css';

const Filter = () => {
    const { products } = useContext(CartContext);
    const categories = [...new Set(products.map((product) => product.category).filter(Boolean))];

    return (
        <aside className="sidebar">
            <h5>Filtrar productos</h5>
            <ul className="list-unstyled">
                {categories.map((category) => {
                    const subcategories = [...new Set(products
                        .filter((product) => product.category === category)
                        .map((product) => product.subcategory)
                        .filter(Boolean))];
                    const categoryPath = slugify(category);

                    return (
                        <li className="mt-2" key={category}>
                            <h6>{category}</h6>
                            <ul className="list-unstyled ms-3">
                                {subcategories.map((subcategory) => (
                                    <li key={subcategory}>
                                        <NavLink
                                            to={`/products/${categoryPath}/${slugify(subcategory)}`}
                                            className={({ isActive }) => `link${isActive ? ' active-filter' : ''}`}
                                        >
                                            {subcategory}
                                        </NavLink>
                                    </li>
                                ))}
                                <li>
                                    <NavLink
                                        to={`/products/${categoryPath}`}
                                        className={({ isActive }) => `link${isActive ? ' active-filter' : ''}`}
                                        end
                                    >
                                        Ver {category.toLowerCase()}
                                    </NavLink>
                                </li>
                            </ul>
                        </li>
                    );
                })}
                <li className="mt-2">
                    <NavLink to="/products" className={({ isActive }) => `link${isActive ? ' active-filter' : ''}`} end>
                        Todos los productos
                    </NavLink>
                </li>
            </ul>
        </aside>
    );
};

export default Filter;
