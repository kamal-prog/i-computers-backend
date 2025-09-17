import express from "express" 

import { getAllProducts, getProductByID, createProduct, deleteProduct, updateProduct} from "../controllers/productController.js";

const productRouter = express.Router()

productRouter.get("/trending", (req, res) => {
    res.json({
        message: "Trending products endpoint",
    });
});

productRouter.get("/", getAllProducts)

productRouter.post("/", createProduct)

productRouter.get("/:productID", getProductByID)

productRouter.delete("/:productID", deleteProduct)

productRouter.put("/:productID", updateProduct)

export default productRouter