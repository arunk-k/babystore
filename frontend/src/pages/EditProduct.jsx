import { useEffect, useState } from "react";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import { useNavigate, useParams } from "react-router-dom";
import { updateProduct, fetchProducts } from "../redux/productThunks";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Spinner } from "react-bootstrap";

const EditProduct = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const nav = useNavigate();

  const { products, loading } = useSelector((state) => state.productSlice);
  const [showSuccess, setShowSuccess] = useState(false);

  const [form, setForm] = useState({
    name: "",
    brand: "",
    category: "",
    stock: "",
    price: "",
    addedDate: "",
  });

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    const product = products.find((p) => p._id === id);
    if (product) {
      setForm({
        ...product,
        addedDate: product.addedDate?.split("T")[0],
      });
    }
  }, [products, id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(updateProduct({ id, updatedData: form })).unwrap();
      setShowSuccess(true);
      setTimeout(() => nav("/"), 1500);
    } catch (err) {
      alert("Failed to update product!");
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
          <Alert
            variant="info"
            onClose={() => setShowSuccess(false)}
            dismissible
            className="mt-3"
          >
            Product updated successfully!
          </Alert>
        )}

        <h3 className="ps-4 pt-4 text-light">Edit Baby Product</h3>

        {loading ? (
          <div className="d-flex justify-content-center align-items-center gap-2 p-5 text-light">
            <span style={{ fontSize: "17px" }}>Loading...</span>
            <Spinner animation="grow" variant="light" size="sm" />
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <FloatingLabel
              label="Product Name"
              className="ms-4 mt-4 me-4 text-secondary"
            >
              <Form.Control
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </FloatingLabel>

            <FloatingLabel
              label="Brand"
              className="ms-4 mt-4 me-4 text-secondary"
            >
              <Form.Control
                type="text"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
                required
              />
            </FloatingLabel>

            <FloatingLabel
              label="Category"
              className="ms-4 mt-4 me-4 text-secondary"
            >
              <Form.Control
                type="text"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                required
              />
            </FloatingLabel>

            <FloatingLabel
              label="Stock Count"
              className="ms-4 mt-4 me-4 text-secondary"
            >
              <Form.Control
                type="number"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                required
              />
            </FloatingLabel>

            <FloatingLabel
              label="Price ₹"
              className="ms-4 mt-4 me-4 text-secondary"
            >
              <Form.Control
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
              />
            </FloatingLabel>

            <FloatingLabel
              label="Added Date"
              className="ms-4 mt-4 me-4 text-secondary"
            >
              <Form.Control
                type="date"
                value={form.addedDate}
                onChange={(e) =>
                  setForm({ ...form, addedDate: e.target.value })
                }
              />
            </FloatingLabel>

            <div className="d-flex justify-content-center gap-3 mt-4">
              <button
                type="submit"
                style={{ backgroundColor: "#01607a" }}
                className="btn btn-light text-light mb-4 px-4"
              >
                Update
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

export default EditProduct;
