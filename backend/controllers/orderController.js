const orderModel = require("../models/orderModel");
const productModel = require("../models/productsModels");
//order create api = api/v1/order
exports.createOrder = async (req, res, next) => {
    console.log(req.body);
    const cart_Items = req.body;
    const amount = Number(cart_Items.reduce((acc, item) => { return acc += item.qty * item.product.price }, 0).toFixed(2));
    const status = 'pending';

    console.log("amount", amount);
    const order = await orderModel.create({
        cartItems: cart_Items,
        amount,
        status,
        address: "123",
        createdAt: new Date()
    })
    //update stock

    const updateStock = async () => {
        for (const item of cart_Items) {
            const product = await productModel.findById(item.product._id);
            product.stock -= item.qty;
            await product.save();
        }
    }
    await updateStock();
    res.status(200).json({
        success: true,
        order
    })
}
