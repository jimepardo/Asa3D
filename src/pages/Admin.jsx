import React, { useContext, useEffect, useRef, useState } from 'react';
import ProductAddForm from '../components/ProductAddForm';
import ProductEditForm from '../components/ProductEditForm';
import { AdminContext } from '../context/AdminContext';
import { Modal } from 'bootstrap';
import Pagination from '../components/Pagination';
import { formatCurrency } from '../services/sales';
import { PRODUCT_PLACEHOLDER_IMAGE } from '../utils/productImage';

const Admin = () => {

    const { products, load, error, open, setOpen, selected, setSelected, openEditor, setOpenEditor,
        addProduct, editProduct, deleteProduct
    } = useContext(AdminContext);

    const addModalRef = useRef(null);
    const editModalRef = useRef(null);

    useEffect(() => {
        let addBsModal = null;
        let editBsModal = null;
        const addModalElement = addModalRef.current;
        const editModalElement = editModalRef.current;

        if (addModalElement) {
            addBsModal = new Modal(addModalElement);
            if (open) {
                addBsModal.show();
            } else {
                addBsModal.hide();
            }
        }

        if (editModalElement) {
            editBsModal = new Modal(editModalElement);
            if (openEditor) {
                editBsModal.show();
            } else {
                editBsModal.hide();
            }
        }

        const handleAddModalHidden = () => setOpen(false);
        if (addModalElement) {
            addModalElement.addEventListener('hidden.bs.modal', handleAddModalHidden);
        }

        const handleEditModalHidden = () => {
            setOpenEditor(false);
            setSelected(null);
        };
        if (editModalElement) {
            editModalElement.addEventListener('hidden.bs.modal', handleEditModalHidden);
        }

        return () => {
            if (addModalElement) {
                addModalElement.removeEventListener('hidden.bs.modal', handleAddModalHidden);
            }
            if (editModalElement) {
                editModalElement.removeEventListener('hidden.bs.modal', handleEditModalHidden);
            }
            if (addBsModal) addBsModal.hide();
            if (editBsModal) editBsModal.hide();
        };
    }, [open, openEditor, setOpen, setOpenEditor, setSelected]);

    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 20;

    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);

    const totalPages = Math.ceil(products.length / productsPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <div id='main-content-wrapper'>
            {load ? (
                <p>Cargando...</p>
            ) : (
                <div className='container-fluid justify-content-center'><br />
                    <h1 className="title" style={{ color: '#261b36' }}>Administrar catálogo</h1>
                    {error && <p className="catalog-error" role="alert">No se pudo cargar el catálogo.</p>}
                    <p className="admin-storage-note">Los cambios se guardan en este navegador y no se sincronizan con otros dispositivos.</p>
                    <br />
                    <button className="btn mb-3 btnSession p-2" onClick={() => setOpen(true)}>
                        Agregar Producto
                    </button>
                    <ul className="list">
                        {currentProducts.map((product) => (
                            <li key={product.id} className="listItem">
                                <img
                                    src={product.img || PRODUCT_PLACEHOLDER_IMAGE}
                                    alt={product.name}
                                    className="listItemImage"
                                />
                                <span>{product.name}</span>
                                <span>{formatCurrency(product.price)} · {product.madeToOrder ? 'A pedido' : `Stock: ${product.stock}`}</span>
                                <div>
                                    <button className="btn btnSession" onClick={() => {
                                        setOpenEditor(true)
                                        setSelected(product)
                                    }}>Editar</button>

                                    <button className="btn m-2 btn-seem" onClick={() => deleteProduct(product.id)} >Eliminar</button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            <Pagination
                currentPage={currentPage} totalPages={totalPages} paginate={paginate} />

            <div className="modal fade" id="addProductModal" tabIndex="-1" aria-labelledby="addProductModalLabel" aria-hidden="true" ref={addModalRef}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="addProductModalLabel">Agregar Nuevo Producto</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <ProductAddForm onAdd={addProduct} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="modal fade" id="editProductModal" tabIndex="-1" aria-labelledby="editProductModalLabel" aria-hidden="true" ref={editModalRef}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="editProductModalLabel">Editar Producto</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">

                            {selected && (
                                <ProductEditForm selectedProduct={selected} onEdit={editProduct} />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admin;