import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, deleteProduct } from "../redux/productThunks";
import Header from "../components/Header";
import { Table, Alert, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";

const Home = () => {
    const dispatch = useDispatch();
    const { products, loading, error } = useSelector((state) => state.productSlice);
    const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this product?");
        if (!confirmDelete) return;

        try {
            await dispatch(deleteProduct(id)).unwrap();
            setShowDeleteSuccess(true);
            dispatch(fetchProducts());
            setTimeout(() => setShowDeleteSuccess(false), 2000);
        } catch (error) {
            console.log("Delete failed", error);
        }
    };

    return (
        <>
            <Header />

            <div className="container mt-5 pt-2">

                {showDeleteSuccess && (
                    <Alert variant="danger" onClose={() => setShowDeleteSuccess(false)} dismissible>
                        Product deleted successfully!
                    </Alert>
                )}

                <div className="d-flex justify-content-end mb-3">
                    <Link
                        to="/add-product"
                        className="btn btn-light rounded-pill px-4"
                        style={{ backgroundColor: "#04495c", color: "#fcf2f7" }}
                    >
                        Add Product <i className="fa-solid fa-plus fa-sm"></i>
                    </Link>
                </div>

                <div className="table-responsive">
                    <Table
                        style={{ background: "linear-gradient(to right,rgb(21, 113, 138), #033543)" }}
                        className="text-light"
                        responsive="xs"
                    >
                        <thead>
                            <tr>
                                <th>S.No</th>
                                <th>Name</th>
                                <th>Brand</th>
                                <th>Category</th>
                                <th>Stock</th>
                                <th>Price</th>
                                <th>Added Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="8" className="text-center">
                                        <div className="d-flex justify-content-center align-items-center gap-2">
                                            <span>Loading...</span>
                                            <Spinner animation="grow" variant="light" size="sm" />
                                        </div>
                                    </td>
                                </tr>
                            ) : error ? (
                                <tr>
                                    <td colSpan="8">
                                        <h4 className="text-center">{error}</h4>
                                    </td>
                                </tr>
                            ) : products.length > 0 ? (
                                products.map((item, index) => (
                                    <tr key={item._id}>
                                        <td>{index + 1}</td>
                                        <td>{item.name}</td>
                                        <td>{item.brand}</td>
                                        <td>{item.category}</td>
                                        <td>{item.stock}</td>
                                        <td>₹{item.price}</td>
                                        <td>{new Date(item.addedDate).toLocaleDateString()}</td>
                                        <td>
                                            <Link
                                                to={`/edit-product/${item._id}`}
                                                className="btn btn-outline-light btn-sm me-2 mb-2"
                                            >
                                                <i className="fa-solid fa-pen"></i>
                                            </Link>

                                            <button
                                                onClick={() => handleDelete(item._id)}
                                                className="btn btn-outline-danger btn-sm mb-2"
                                            >
                                                <i className="fa-solid fa-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" className="text-center fst-italic">
                                        No products found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </Table>
                </div>
            </div>
        </>
    );
};

export default Home;
