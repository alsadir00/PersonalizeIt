import clientModel from "../models/clientModel"


// Get all clients
export const getClients = async (req, res) => {
    try {
        const clients = await clientModel.find({});
        res.json({ success: true, clients });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};


// Get single client
export const singleClient = async (req, res) => {
    try {
        const { id } = req.params;
        const client = await clientModel.findById(id);
        if (!client) return res.status(404).json({ success: false, message: "Client not found" });
        res.json({ success: true, client });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};



// Delete client
export const deleteClient = async (req, res) => {
    try {
        const { id } = req.params;
        await clientModel.findByIdAndDelete(id);
        res.json({ success: true, message: "Client deleted successfully!" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};


// Create new client
export const createClient = async (req, res) => {
    try {
        const { name, city, phone, type } = req.body;
        const client = new clientModel({ name, city, phone, type });
        await client.save();
        res.json({ success: true, message: "Client added successfully!", client });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};




// add transaction, edit transaction, delete client, close transaction, delete transaction
// add transaction

export const addTransaction = async (req, res) => {
    try {
        const { clientId, reason, remark, type, amount } = req.body;
        const client = await clientModel.findById(clientId);
        if (!client) return res.status(404).json({ success: false, message: "Client not found" });

        const transaction = { reason, remark, type, amount };
        client.transactions.push(transaction);

        // Update balance
        client.balance += type === "credit" ? amount : -amount;

        await client.save();
        res.json({ success: true, message: "Transaction added", client });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// edit transaction
// export const editTransaction = async (req, res) => {
    
// }

// close transaction


// Close client account
export const closeTransaction = async (req, res) => {
    try {
        const { clientId } = req.body;
        const client = await clientModel.findById(clientId);
        if (!client) return res.status(404).json({ success: false, message: "Client not found" });

        client.isOpen = false;
        await client.save();

        res.json({ success: true, message: "Client account closed", client });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};


// Delete transaction
export const deleteTransaction = async (req, res) => {
    try {
        const { clientId, transactionId } = req.body;
        const client = await clientModel.findById(clientId);
        if (!client) return res.status(404).json({ success: false, message: "Client not found" });

        const transaction = client.transactions.id(transactionId);
        if (!transaction) return res.status(404).json({ success: false, message: "Transaction not found" });

        // Adjust balance
        client.balance -= transaction.type === "credit" ? transaction.amount : -transaction.amount;

        transaction.remove();
        await client.save();

        res.json({ success: true, message: "Transaction deleted", client });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};




