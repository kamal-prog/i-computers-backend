import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    productID: {
        type: String,
        required: true,
        unique: true
    },
    
    name: {
        type: String,
        required: true,
    },
    altNames: {
        type: [String],
        default: [],
    },
    description: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    labelledPrice: {
        type: Number,
        required: true
    },
    image: {
        type: [String],
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    brand : {
        type : String,
        required : true,
        default : "No brand"
    },
    stock : {
        type : Number,
        required : true,
        default : 0
    },
    quantity : {
        type : Number,
        required : true
    },
    isAvailable : {
        type : Boolean,
        default : true
    },
    isDeleted : {
        type : Boolean,
        default : false
    }
});

const Product = mongoose.model("Product", productSchema);
export default Product;