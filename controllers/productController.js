import e from "express";
import Product from "../models/Product.js";
import { isAdmin } from "./userController.js";

export function createProduct(req, res) {
    if (!isAdmin(req)) {
        return res.status(403).json({
            message: "Forbidden",
        });
    }

    const product = new Product(req.body);

    product.save()
        .then(() => {
            res.json({
                message: "Product created successfully",
            });
        })
        .catch((err) => {
            res.status(500).json({
                message: "Error creating product",
                error: err.message,
            });
        });
}

export function getAllProducts(req, res) {
    if (isAdmin(req)) {
        Product.find()
            .then((products) => {
                res.json(products);
            })
            .catch((err) => {
                res.status(500).json({
                    message: "Error fetching products",
                    error: err.message,
                });
            });
    } else {
        Product.find({ isAvailable: true })
            .then((products) => {
                res.json(products);
            })
            .catch((err) => {
                res.status(500).json({
                    message: "Error fetching products",
                    error: err.message,
                });
            });
    }
}

export function deleteProduct(req, res) {
    if (!isAdmin(req)) {
        return res.status(403).json({
            message: "Only Admin Can Delete Products",
        })
        return
    }

    const productID = req.params.productID

    Product.deleteOne({productID : productID})
        .then(() => {
            res.json({
                message: "Product deleted successfully",
            });
        })
        
}

export function updateProduct(req, res) {
    if (!isAdmin(req)) {
        return res.status(403).json({
            message: "Only Admin Can Update Products",
        })
        return
    }

    const productID = req.params.productID

    Product .updateOne({productID : productID}, req.body)
        .then(() => {
            res.json({
                message: "Product updated successfully",
            });
        }
    )
}

export function getProductByID(req, res) {
    const productID = req.params.productID

    Product.findOne({productID : productID})
        .then((product) => {
            if(product == null){
                res.status(404).json({
                    message: "Product not found",
                })
            }else{
                if(product.isAvailable){
                    res.json(product)
                }else{
                    if(isAdmin(req)){
                        res.json(product)
                    }else{
                        res.status(404).json({
                            message: "Product not found",
                        })
                    }   
                }
            }
        }
    )
        .catch((err) => {
            res.status(500).json({
                message: "Error fetching product",
                error: err.message,
            });
        }
    )
}