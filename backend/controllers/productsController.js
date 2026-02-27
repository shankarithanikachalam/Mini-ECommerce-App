const ProductModel = require('../models/productsModels');
//get products api - api/v1/products
exports.getProducts = async (req, res, next) => {
    const query = req.query.keyword ? {
        name: {
            $regex: req.query.keyword, //regex [Regular Expression] is used to search for the keyword in the name of the product and i is used to make it case insensitive
            $options: "i"
        }
    }:{}
    const products = await ProductModel.find(query);
    res.status(200).json({
        success: true,
        products
    })
}

//get single product api - api/v1/products/:id
exports.getSingleProducts = async (req, res, next) => {
    try {
        console.log(req.params.id);

        const singleProduct = await ProductModel.findById(req.params.id);
        res.status(200).json({
            success: true,
            singleProduct
        })
    } catch (e) {
        res.status(404).json({
            success: false,
            message: e.message
        })
    }

}   