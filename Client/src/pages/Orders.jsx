import React, { useState } from "react";
import { orders } from "../assets/assets";

const Orders = () => {
  // 🔹 Normalize incoming demo data (convert `items` -> `ordered`, `_id` -> `id`)
  const normalizeOrders = (list) =>
    list.map((o, idx) => ({
      id: o._id || `orders${idx + 1}`,
      name: o.name,
      date: new Date(o.date).toLocaleDateString(),
      ordered: o.items || o.ordered || [],
    }));

  const [ordersCollection, setOrdersCollection] = useState(normalizeOrders(orders));
  const [showInput, setShowInput] = useState(false);
  const [showIndex, setShowIndex] = useState(null);

  const [name, setName] = useState("");
  const [item, setItem] = useState("");
  const [quan, setQuan] = useState("");
  const [unit, setUnit] = useState("");
  const [tempItems, setTempItems] = useState([]);

  // 🔹 Add Item
  const addItem = (e) => {
    e.preventDefault();
    if (!item || !quan || !unit) return;

    setTempItems((prev) => [
      ...prev,
      { id: prev.length + 1, item, quan, unit },
    ]);
    setItem("");
    setQuan("");
    setUnit("");
  };

  // 🔹 Submit Order
  const submitOrder = (e) => {
    e.preventDefault();
    if (!name || tempItems.length === 0) return;

    const newOrder = {
      id: `orders${ordersCollection.length + 1}`,
      name,
      date: new Date().toLocaleDateString(),
      ordered: tempItems,
    };

    setOrdersCollection((prev) => [...prev, newOrder]);
    setName("");
    setTempItems([]);
    setShowInput(false);
  };

  // 🔹 Delete Order
  const deleteOrder = (id) => {
    setOrdersCollection((prev) => prev.filter((o) => o.id !== id));
    if (showIndex === id) setShowIndex(null); // close modal if same order open
  };

  const selectedOrder = ordersCollection.find((order) => order.id === showIndex);

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="border-2 -mt-5 mx-5 border-[#5b798bff] rounded-xl">
        <div className="flex justify-evenly px-5 py-5">
          <p className="font-bold text-2xl">Manage Orders</p>
          <button
            onClick={() => setShowInput(true)}
            className="border-2 border-[#5b798bff] cursor-pointer hover:bg-[#5b798bff] hover:text-white transition-all duration-300 px-2 py-2 rounded-xl flex gap-6"
          >
            Add Order
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </span>
          </button>
        </div>

        {/* Input Form */}
        {showInput && (
          <div className="mt-5 mb-3">
            <div className="bg-white flex flex-col mx-4 p-5 rounded-lg">
              <div className="flex justify-between">
                <h2 className="text-xl text-[#5b798bff] font-bold">Take Order</h2>
                <button onClick={() => { setShowInput(false); setTempItems([]); }}>
                  ❌
                </button>
              </div>

              <form className="flex flex-col gap-3">
                <input
                  onChange={(e) => setName(e.target.value)} value={name}
                  type="text" placeholder="Client Name"
                  className="w-full outline-[#5b798bff] border border-gray-300 p-2 rounded-lg"
                />

                <div className="border-2 rounded-lg border-gray-500 grid grid-cols-2 gap-2 px-3 py-1">
                  <input
                    onChange={(e) => setItem(e.target.value)} value={item}
                    type="text" placeholder="Item Name"
                    className="outline-[#5b798bff] border border-gray-300 p-2 rounded-lg"
                  />
                  <input
                    onChange={(e) => setQuan(e.target.value)} value={quan}
                    type="text" placeholder="Quantity"
                    className="outline-[#5b798bff] border border-gray-300 p-2 rounded-lg"
                  />
                  <select
                    onChange={(e) => setUnit(e.target.value)} value={unit}
                    className="border border-gray-300 p-2 rounded-lg outline-[#5b798bff] text-gray-600"
                  >
                    <option value="">Unit Type</option>
                    <option value="kg">KG</option>
                    <option value="ktn">Karton</option>
                    <option value="pkt">Packet</option>
                    <option value="dzn">Dozen</option>
                    <option value="pcs">Pieces</option>
                  </select>

                  <div className="flex gap-2">
                    <button onClick={addItem}
                      className="rounded-lg w-full px-3 py-1.5 bg-[#5b798bff] text-white font-bold">
                      Add
                    </button>
                    <button type="button" onClick={() => { setItem(""); setQuan(""); setUnit(""); }}
                      className="rounded-lg w-full px-3 py-1.5 bg-red-600 text-white font-bold">
                      Clear
                    </button>
                  </div>
                </div>
              </form>

              {/* Preview tempItems */}
              {tempItems.length > 0 && (
                <div className="border-2 border-gray-500 rounded-lg mt-5">
                  <div className="flex bg-gray-200 items-start rounded-t-lg gap-3 w-full px-2">
                    <b className="w-1/5">No.</b>
                    <b className="w-[10%]">Qnt</b>
                    <b className="w-1/4">Unit</b>
                    <b className="w-1/3">Item</b>
                  </div>
                  {tempItems.map((item) => (
                    <div key={item.id} className="flex px-2 w-full gap-3 border-t border-gray-400">
                      <p className="w-1/5">{item.id}</p>
                      <p className="w-[10%]">{item.quan}</p>
                      <p className="w-1/4">{item.unit}</p>
                      <p className="w-1/3">{item.item}</p>
                    </div>
                  ))}
                </div>
              )}

              <button onClick={submitOrder}
                className="cursor-pointer hover:bg-[#365d75ff] bg-[#5b798bff] px-6 mt-4 text-white py-2 rounded-lg w-full">
                Add Order
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Orders List */}
      <div className="border border-gray-500 mt-10 mx-5 rounded-xl overflow-y-scroll h-160">
        <p className="font-bold text-2xl text-center">All Orders</p>
        {ordersCollection.map((order) => (
          <div key={order.id} className="flex flex-col gap-3 px-5 py-3">
            <div className="border rounded-lg px-5 flex flex-col gap-2 py-3">
              <div className="flex justify-between">
                <p className="font-bold text-lg">{order.name}</p>
                <p className="font-semibold">{order.date}</p>
              </div>
              <div className="flex justify-between items-center">
                <button onClick={() => setShowIndex(order.id)}
                  className="rounded-lg hover:bg-[#365d75ff] px-3 py-1.5 bg-[#5b798bff] text-white font-bold">
                  See Order
                </button>
                <button onClick={() => deleteOrder(order.id)} className="hover:text-red-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-6 cursor-pointer hover:text-red-600">
                    <path
                      fillRule="evenodd"
                      d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Modal */}
        {showIndex && selectedOrder && (
          <div className="absolute top-50 left-0 right-0 bg-white z-10 p-5 rounded-lg shadow-lg mx-10 h-150 overflow-y-scroll">
            <div className="flex justify-end">
              <button onClick={() => setShowIndex(null)}>❌</button>
            </div>

            <div className="border-2 border-gray-400 rounded-xl py-2">
              <div className="flex items-start gap-3 w-full px-2">
                <b className="w-1/5">No.</b>
                <b className="w-[10%]">Qnt</b>
                <b className="w-1/4">Unit</b>
                <b className="w-1/3">Item</b>
              </div>
              {selectedOrder.ordered.map((item, idx) => (
                <div key={idx} className="flex px-2 w-full gap-3 border-t border-gray-400">
                  <p className="w-1/5">{idx + 1}</p>
                  <p className="w-[10%]">{item.quan || item.qty}</p>
                  <p className="w-1/4">{item.unit || "-"}</p>
                  <p className="w-1/3">{item.item || item.product}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
