import React, { useContext, useState } from "react";
import { MainContext } from "../context/MainContext";
import { useParams } from "react-router-dom";
import { clients } from "../assets/assets";

const Page = () => {
  const { singleId } = useParams();
  const { highlight } = useContext(MainContext);

  const selectedClient = clients.find(
    (client) => String(client._id) === String(singleId).replace(":", "")
  );

  if (!selectedClient) {
    return <div className="p-6 text-red-600">Client not found!</div>;
  }

  const [transactions, setTransactions] = useState(
    selectedClient.transactions || []
  );
  const [visible, setVisible] = useState(false);
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    amount: "",
    reason: "",
    remark: "",
    action: "",
  });

  const resetForm = () =>
    setForm({ amount: "", reason: "", remark: "", action: "" });

  const cancel = () => {
    resetForm();
    setShow(false);
  };

  const add = (e) => {
    e.preventDefault();
    const newTx = {
      id: transactions.length + 1,
      type: form.action === "add" ? "credit" : "debit", // match your data
      amount: parseFloat(form.amount),
      reason: form.reason,
      remark: form.remark,
      date: new Date(), // store as Date object
    };
    setTransactions([newTx, ...transactions]);
    resetForm();
    setShow(false);
  };

  const updateAmount = (id, newAmount) => {
    setTransactions((prev) =>
      prev.map((tx) =>
        tx.id === id ? { ...tx, amount: parseFloat(newAmount) || 0 } : tx
      )
    );
  };

  const closeTransaction = () => {
    setTransactions((prev) =>
      prev.map((tx) =>
        tx.id === editId ? { ...tx, isOpen: false } : tx
      )
    );
    setEditId(null);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col gap-5 border-2 border-[#5b798bff] rounded-xl py-3 px-5 mx-8 mt-4">
        <div className="flex justify-between">
          <h1 className="text-center text-4xl font-bold text-[#5b798bff]">
            {selectedClient.name}
          </h1>
          {selectedClient?.isOpen && (
            <button onClick={closeTransaction} className="border bg-orange-200 border-orange-300 px-3 py-1 items-center rounded-lg font-bold text-orange-400 flex justify-end">Close</button>
          )}
        </div>

        <p className="text-center text-gray-800 text-sm">{selectedClient.city}</p>

        <div className="flex gap-2 items-center justify-center">
          <div className="border h-9 border-[#5b798bff] px-3 py-1 rounded-md flex items-center gap-2">
            <span>Net Total:</span>
          </div>
          <div
            onClick={() => setVisible(!visible)}
            className="flex gap-2 items-center cursor-pointer"
          >
            {visible ? (
              <span className="tracking-widest text-gray-800">******</span>
            ) : (
              <span
                className={`font-bold text-lg ${
                  highlight(selectedClient.balance)
                    ? "text-green-600"
                    : "text-red-500"
                }`}
              >
                {new Intl.NumberFormat().format(selectedClient.balance)}.00
              </span>
            )}
          </div>
        </div>

        <div className="flex gap-2 items-center justify-between">
          <p className="border border-gray-500 rounded-xl border-2 border-[#5b798bff] font-bold px-3 py-2">
            {new Date().toLocaleDateString()}
          </p>
          {   selectedClient?.isOpen ? (
             <button
              onClick={() => setShow(true)}
              className="border flex gap-2 items-center rounded-xl font-bold px-3 py-2 border-2 border-[#5b798bff] hover:bg-[#5b798bff] hover:text-white transition-all duration-300"
            >
            Add Transaction
          </button>
          ) : (
            <div className="border border-red-500 px-5 py-2 rounded-lg bg-red-300">
              <p className="text-gray-800 font-bold">Closed!</p>
            </div>
          )}

        </div>
      </div>

      {/* Transaction Modal */}
      {show && (
        <div className="fixed w-full h-full top-0 left-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white flex flex-col mx-4 p-5 w-80 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl text-[#5b798bff] font-bold">
                Take Transaction
              </h2>
              <button onClick={cancel}>✖</button>
            </div>

            <form onSubmit={add} className="flex flex-col gap-3">
              <input
                required
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                value={form.amount}
                type="number"
                placeholder="Amount"
                className="outline-[#5b798bff] border border-gray-300 p-2 rounded-lg"
              />
              <input
                required
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
                value={form.reason}
                type="text"
                placeholder="Reason"
                className="outline-[#5b798bff] border border-gray-300 p-2 rounded-lg"
              />
              <select
                required
                onChange={(e) => setForm({ ...form, action: e.target.value })}
                value={form.action}
                className="border font-bold border-gray-300 p-2 rounded-lg outline-[#5b798bff] text-gray-600"
              >
                <option value="">Transaction Type</option>
                <option value="add">Deposit (+)</option>
                <option value="minus">Withdrawal (-)</option>
              </select>
              <input
                required
                onChange={(e) => setForm({ ...form, remark: e.target.value })}
                value={form.remark}
                type="text"
                placeholder="Client Name / Remark"
                className="w-full outline-[#5b798bff] border border-gray-300 p-2 rounded-lg"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-4 rounded-lg cursor-pointer hover:bg-[#365d75ff] w-full px-3 py-1.5 bg-[#5b798bff] text-white font-bold"
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={cancel}
                  className="flex-1 rounded-lg cursor-pointer hover:bg-red-700 w-full px-3 py-1.5 bg-red-600 text-white font-bold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Transactions Table */}
      <div className="mx-8 mt-6 overflow-auto rounded-xl shadow-md">
        <table className="w-full text-sm text-left">
          <thead className="bg-gradient-to-r from-[#5b798bff] to-[#365d75ff] text-white">
            <tr>
              <th className="px-5 py-3 font-semibold">Date</th>
              <th className="px-5 py-3 font-semibold">Reason</th>
              <th className="px-5 py-3 font-semibold">Remark</th>
              <th className="px-5 py-3 font-semibold">Type</th>
              <th className="px-5 py-3 font-semibold text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr
                key={tx.id}
                className="hover:bg-blue-50 transition even:bg-gray-100 odd:bg-white"
              >
                <td className="px-5 py-3 text-gray-700">
                  {tx.date instanceof Date
                    ? tx.date.toLocaleDateString()
                    : tx.date}
                </td>
                <td className="px-5 py-3 text-gray-700">{tx.reason}</td>
                <td className="px-5 py-3 text-gray-700">{tx.remark}</td>
                <td
                  className={`px-5 py-3 font-bold ${
                    tx.type === "credit" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {tx.type === "credit" ? "Deposit (+)" : "Withdrawal (-)"}
                </td>
                <td className="px-4 py-2 text-right">
                  {editId === tx.id ? (
                    <input
                      type="number"
                      value={tx.amount}
                      onChange={(e) => updateAmount(tx.id, e.target.value)}
                      className="w-24 outline-[#5b798bff] px-2 py-1 rounded"
                    />
                  ) : (
                    <span
                      onClick={() => setEditId(tx.id)}
                      className="cursor-pointer"
                    >
                      {new Intl.NumberFormat().format(tx.amount)}.00
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editId && (
        <div className="p-4 flex justify-end w-full text-gray-700">
          <button
            onClick={() => setEditId(null)}
            className="bg-[#5b798bff] text-white px-4 py-2 rounded-md cursor-pointer"
          >
            Save
          </button>
        </div>
      )}
    </div>
  );
};

export default Page;
