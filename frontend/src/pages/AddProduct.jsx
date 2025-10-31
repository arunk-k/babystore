import { useEffect, useState } from "react";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import { useNavigate } from "react-router-dom";
import { addProduct, fetchProducts } from "../redux/productThunks";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Spinner } from "react-bootstrap";

const AddProduct = () => {
    const nav = useNavigate();
    const dispatch = useDispatch();

    const { loading } = useSelector((state) => state.productSlice);
    const [showSuccess, setShowSuccess] = useState(false);

    const [data, setData] = useState({
        name: "",
        brand: "",
        category: "",
        stock: "",
        price: "",
        addedDate: new Date().toISOString().split("T")[0],
    });

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, brand, category, stock, price } = data;

        if (!name || !brand || !category || !stock || !price) {
            alert("Please fill in all fields!");
            return;
        }

        try {
            const payload = {
                name,
                brand,
                category,
                stock: Number(stock),
                price: Number(price),
                addedDate: new Date(data.addedDate),
            };

            const result = await dispatch(addProduct(payload)).unwrap();
            if (result) {
                setShowSuccess(true);
                setTimeout(() => nav("/"), 1500);
            }
        } catch (err) {
            alert("Failed to add product. Try again!");
            console.error(err);
        }
    };

    return (
        <div
            style={{
                background: "linear-gradient(to right, #106c85, #033543)",
                minHeight: "100vh",
            }}
            className="d-flex justify-content-center pt-5 pb-4 px-3"
        >
            <div
                className="p-3 p-md-4 rounded border shadow w-100"
                style={{
                    background: "linear-gradient(to right, #15718a, #033543)",
                    maxWidth: "500px",
                }}
            >
                {showSuccess && (
                    <div className="pt-3">
                        <Alert
                            variant="info"
                            onClose={() => setShowSuccess(false)}
                            dismissible
                        >
                            Product added successfully!
                        </Alert>
                    </div>
                )}

                <h3 className="ps-4 pt-4 text-light">Add Baby Product</h3>

                {loading ? (
                    <div className="d-flex justify-content-center align-items-center gap-2 p-5 text-light">
                        <span style={{ fontSize: "17px" }}>Loading...</span>
                        <Spinner animation="grow" variant="light" size="sm" />
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <FloatingLabel
                            controlId="floatingName"
                            label="Product Name"
                            className="ms-4 mt-4 me-4 text-secondary"
                        >
                            <Form.Control
                                type="text"
                                value={data.name}
                                placeholder="Product Name"
                                onChange={(e) => setData({ ...data, name: e.target.value })}
                                required
                            />
                        </FloatingLabel>

                        <FloatingLabel
                            controlId="floatingBrand"
                            label="Brand"
                            className="ms-4 mt-4 me-4 text-secondary"
                        >
                            <Form.Control
                                type="text"
                                value={data.brand}
                                placeholder="Brand"
                                onChange={(e) => setData({ ...data, brand: e.target.value })}
                                required
                            />
                        </FloatingLabel>

                        <FloatingLabel
                            controlId="floatingCategory"
                            label="Category"
                            className="ms-4 mt-4 me-4 text-secondary"
                        >
                            <Form.Control
                                type="text"
                                value={data.category}
                                placeholder="Category"
                                onChange={(e) => setData({ ...data, category: e.target.value })}
                                required
                            />
                        </FloatingLabel>

                        <FloatingLabel
                            controlId="floatingStock"
                            label="Stock Count"
                            className="ms-4 mt-4 me-4 text-secondary"
                        >
                            <Form.Control
                                type="number"
                                value={data.stock}
                                placeholder="Stock"
                                onChange={(e) => setData({ ...data, stock: e.target.value })}
                                required
                            />
                        </FloatingLabel>

                        <FloatingLabel
                            controlId="floatingPrice"
                            label="Price ₹"
                            className="ms-4 mt-4 me-4 text-secondary"
                        >
                            <Form.Control
                                type="number"
                                value={data.price}
                                placeholder="Price"
                                onChange={(e) => setData({ ...data, price: e.target.value })}
                                required
                            />
                        </FloatingLabel>

                        <FloatingLabel
                            controlId="floatingDate"
                            label="Added Date"
                            className="ms-4 mt-4 me-4 text-secondary"
                        >
                            <Form.Control
                                type="date"
                                value={data.addedDate}
                                onChange={(e) =>
                                    setData({ ...data, addedDate: e.target.value })
                                }
                            />
                        </FloatingLabel>

                        <div className="d-flex justify-content-center gap-3 mt-4">
                            <button
                                type="submit"
                                style={{ backgroundColor: "#01607a" }}
                                className="btn btn-light text-light mb-4 px-4"
                            >
                                Save
                            </button>
                            <button
                                type="button"
                                style={{ backgroundColor: "#455659" }}
                                onClick={() => nav("/")}
                                className="btn btn-light text-light mb-4 px-4"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default AddProduct;
