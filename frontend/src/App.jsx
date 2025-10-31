import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import AddProduct from "./pages/AddProduct"
import EditProduct from "./pages/EditProduct"



const App = () => {
    return (
        <>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/add-product" element={<AddProduct />} />
                <Route path="/edit-product/:id" element={<EditProduct />} />

            </Routes>
        </>
    )
}

export default App
