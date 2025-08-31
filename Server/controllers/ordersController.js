
import ordersModel from '../models/ordersModel.js'



export const getOrders = async (req, res) => {

    try {
        const orders = await ordersModel.find({});
        res.json({ success: true, orders });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }

}


export const addOrder = async (req, res) => {

     try {
        const { name, orders } = req.body;
        if (!name || !orders) {
            return res.json({ success: false, message: "Missing required fields" });
        }


        const data = {
            name,
            orders,
            date: Date.now()
        }
        const newOrder = new ordersModel(data);
        await newOrder.save();
        res.json({ success: true, message: "Order Is added successfully!", order: newOrder });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }

}
export const deleteOrder = async (req, res) => {
    try {

        const { id } = req.params;
        await ordersModel.findByIdAndDelete(id);
        res.json({ success: true, message: "Order is deleted successfully!" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}