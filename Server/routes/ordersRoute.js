import express from "express"
import { addOrder, deleteOrder, getOrders } from "../controllers/ordersController";


const ordersRouter = express.Router();


ordersRouter.get("/all-orders",getOrders)
ordersRouter.post("/add-order",addOrder)
ordersRouter.delete("/delete-order/:id",deleteOrder)



export default ordersRouter;