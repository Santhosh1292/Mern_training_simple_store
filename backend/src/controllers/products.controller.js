const Product = require('../model/products.model');

async function createProduct(req, res) {
    try {
        const product = await Product.create(req.body);
        res.status(200).json({
            success: true,
            data: product
        });
    }catch(error){
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
}
async function getProducts(req, res) {
    try{
        const products = await Product.find();
        if(!products){
            return res.status(404).json({
                success: false,
                message: "Products not found"
            });
        }
        res.status(200).json({
            success: true,
            data: products
        });
    }catch(error){
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
}
async function getProductById(req, res) {
    try{
        const product = await Product.findById(req.params.id);     
        if(!product){
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }
        res.status(200).json({
            success: true,
            data: product
        });
    }catch(error){
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
}
async function updateProduct(req, res) {
    try{
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
             new: true 
            });
        if(!product){
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }
        res.status(200).json({
            success: true,
            data: product
        });
    }catch(error){
        res.status(400).json({
            success: false,
            message: error.message
        });

    }
}
async function deleteProduct(req, res) {
    try{
        const product = await Product.findByIdAndDelete(req.params.id);
        if(!product){
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }  
        res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });
    }catch(error){
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
}

module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
};