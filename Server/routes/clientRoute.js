import express from "express";
import { 
  addTransaction, 
  closeTransaction, 
  createClient, 
  deleteClient, 
  deleteTransaction, 
  editTransaction, 
  getClients, 
  singleClient 
} from "../controllers/clientController.js";

const clientRouter = express.Router();

// Clients
clientRouter.get("/clients", getClients);               // get all clients
clientRouter.get("/clients/:id", singleClient);         // get single client
clientRouter.post("/clients", createClient);            // create new client
clientRouter.delete("/clients/:id", deleteClient);      // delete client
clientRouter.patch("/clients/:id/close", closeTransaction); // close client

// Transactions (nested under client)
clientRouter.post("/clients/:id/transactions", addTransaction);              // add transaction
clientRouter.put("/clients/:id/transactions/:transactionId", editTransaction); // edit transaction
clientRouter.delete("/clients/:id/transactions/:transactionId", deleteTransaction); // delete transaction

export default clientRouter;
