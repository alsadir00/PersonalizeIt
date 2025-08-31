import React, { useState } from 'react';

const Factors = () => {
  const [nums, setNums] = useState([]);

  const [price, setPrice] = useState("");
  const [quan, setQuan] = useState("");

  const addItem = () => {
    if (!price || !quan) return;
    const data = {
      id: Date.now(),
      price: Number(price),
      quan: Number(quan),
      product: Number(price) * Number(quan)
    };
    setNums(prev => [...prev, data]);
    setPrice("");
    setQuan("");
  };

  const clearItem = () => {
    setPrice("");
    setQuan("");
  };

  const total = nums.reduce((sum, item) => sum + item.product, 0);

  return (
    <div className='flex flex-col gap-5'>
      <div className='flex items-center px-5 py-4 justify-center gap-3 border-2 mx-10 rounded-xl border-[#5b798bff]'>
        <p className="font-bold text-2xl">Calculate Everything</p>  
      </div>

      <div className='border-2 rounded-lg border-gray-500 bg-white flex flex-col gap-3 py-4 mx-10 '>
        <div className=' w-full flex justify-end px-4 -mt-2'>
          <svg onClick={() => setNums([])} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8 cursor-pointer hover:text-[#5b798bff]">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
          </svg>
        </div>
        <div className='flex flex-col gap-2 justify-center px-13'>
          <input
            required
            onChange={(e) => setPrice(Number(e.target.value))}
            value={price}
            type="number"
            placeholder="Price"
            className="outline-[#5b798bff] border border-gray-300 p-2 rounded-lg"
          />
          <input
            required
            onChange={(e) => setQuan(Number(e.target.value))}
            value={quan}
            type="number"
            placeholder="Quantity"
            className="outline-[#5b798bff] border border-gray-300 p-2 rounded-lg"
          />
        </div>

        <div className="flex justify-evenly px-3 gap-2">
          <button
            onClick={clearItem}
            className="rounded-lg cursor-pointer hover:bg-red-700 px-3 py-1.5 bg-red-600 text-white font-bold"
          >
            Clear
          </button>
          <button
            onClick={addItem}
            className="rounded-lg cursor-pointer hover:bg-[#365d75ff] px-3 py-1.5 bg-[#5b798bff] text-white font-bold"
          >
            Add
          </button>
        </div>

        {nums.length > 0 && (
          <div>
            <div className='border-2 border-gray-500 rounded-md mx-20'>
              <div className="flex items-start gap-3 rounded-md bg-gray-200 w-full px-2">
                <b className="w-[10%]">Qnt</b>
                <b className='text-xl'>*</b>
                <b className="w-1/4">Price</b>
                <b className="w-1/4">Product</b>
              </div>
              {nums.map(item => (
                <div key={item.id} className='border-t flex items-center gap-3 px-2'>
                  <b className="w-[10%]">{item.quan}</b>
                  <b className='text-xl'>*</b>
                  <b className="w-1/4">{item.price}</b>
                  <b className="w-1/4">{item.product}</b>
                </div>
              ))}
            </div>
            <div className='w-full flex justify-end'>
              <button className='border border-gray-400 px-5 py-2 mt-4 mx-20 rounded-md'>
                Total: {total}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Factors;
