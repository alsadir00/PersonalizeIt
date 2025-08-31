import React, { useState } from 'react'

const Orders = () => {


  const [order,setOrder] =useState([
    {quan: 10 , unit: "Kg" , item: "Biscut"},
    {quan: 10 , unit: "Kg" , item: "Biscut"},
    {quan: 10 , unit: "Kg" , item: "Biscut"},
    {quan: 10 , unit: "Kg" , item: "Biscut"},
    {quan: 10 , unit: "Kg" , item: "Biscut"},
    {quan: 10 , unit: "Kg" , item: "Biscut"},
    {quan: 10 , unit: "Kg" , item: "Biscut"},
    {quan: 10 , unit: "Kg" , item: "Biscut"},
    {quan: 10 , unit: "Kg" , item: "Biscut"},
    {quan: 10 , unit: "Kg" , item: "Biscut"}
  ])
  

  const [orders,setOrders] = useState([
    { id: 1, name: "Alsadir" , ordered:order ,date: "10-10-2025"},
    { id: 2, name: "Alsadir" , ordered:order ,date: "10-10-2025"},
    { id: 3, name: "Alsadir" , ordered:order ,date: "10-10-2025"},
    { id: 4, name: "Alsadir" , ordered:order ,date: "10-10-2025"},
    { id: 4, name: "Alsadir" , ordered:order ,date: "10-10-2025"}
  ])
  const [showInput, setShowInput] = useState(false);
  const [name,setName] = useState('')
  const [item,setItem] = useState('')
  const [quan,setQuan] = useState('')
  const [unit,setUnit] = useState('')
  const [tempItems, setTempItems] = useState([])
  const [showIdex, setShowIndex] = useState("")


const addItem = (e) => {
  e.preventDefault()
  let data = {item: item, quan:quan,unit:unit ,id: tempItems.length +1}
  setTempItems(prev => [...prev, data])
  setItem('')
  setQuan('')
  setUnit('')
}
const clearItem = (e) => {
    e.preventDefault()
    setItem('')
    setQuan('')
    setUnit('')
    
}


const submitOrder = (e) =>{
    e.preventDefault()
    setOrder(tempItems);
    let data = {
      name: name,
      id: orders.length+1,
      data: Date.now(),
      ordered:order 
    }
    setOrders(prev => [...prev, data])
    setName("")
    setOrder("")
    setTempItems("")
    setShowInput(false)
}

const selectedOrder = orders.find(order => order.id === showIdex);

  return (
    <div className='flex flex-col'>
      <div className='border-2 -mt-5 mx-5 border-[#5b798bff] rounded-xl'>
        <div className='flex justify-evenly px-5 py-5 '>
           <p className='font-bold text-2xl'>Manage Orders </p>
           <button onClick={() => {setShowInput(true),setTempItems("")}}  className='border-2 border-[#5b798bff] cursor-pointer hover:bg-[#5b798bff] hover:bg-none hover:text-white transtion-all duration-300 px-2 py-2 rounded-xl flex gap-6'>Add Order
             <span> 
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
            </span>
        </button>
        </div>

        {/* input  */}
        {
          showInput && 
          <div className='mt-5 mb-3'>
            <div className='bg-white flex flex-col mx-4   p-5 rounded-lg '>
              <div className='flex justify-center'>
                <h2 className='w-2/3 text-xl text-[#5b798bff] font-bold mb-4 text-end'>Take Order</h2>
                <button onClick={() => setShowInput(false)} className='w-1/3 flex justify-end ' >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-8 cursor-pointer hover:text-[#5b798bff]">
                    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
             
              <form className='flex flex-col gap-3'>
                <input required onChange={(e) => setName(e.target.value)} value= {name} type="tel" placeholder='Client Name' className='w-full outline-[#5b798bff] border border-gray-300 p-2 rounded-lg' />
                <div className='border-2 rounded-lg border-gray-500 grid grid-cols-2 gap-2 px-3 py-1'>
                  <input required onChange={(e) => setItem(e.target.value)} value={item} type="text" placeholder='Item Name' className=' outline-[#5b798bff] border border-gray-300 p-2 rounded-lg' />
                  <input required onChange={(e) => setQuan(e.target.value)} value={quan} type="text" placeholder='Quantity' className=' outline-[#5b798bff] border border-gray-300 p-2 rounded-lg' />
                  <select required onChange={(e) => setUnit(e.target.value)} value={unit}  className='border border-gray-300 p-2 rounded-lg outline-[#5b798bff] text-gray-600' name="" id="">
                    <option className='bg-[#5b798bff] text-white' value="">Unit Type</option>
                    <option value="kg">KG</option>
                    <option value="ktn">Karton </option>
                    <option value="pkt">Pakcket</option>
                    <option value="dzn">Dozon</option>
                    <option value="pcs">Pieces</option>
                  </select> 
                   <div className='flex gap-2 '>
                    <button onClick={addItem} className='rounded-lg cursor-pointer hover:bg-[#365d75ff] w-full px-3 py-1.5 bg-[#5b798bff] text-white font-boled'>Add</button>
                    <button onClick={clearItem} className='rounded-lg cursor-pointer hover:bg-red-700 w-full px-3 py-1.5 bg-red-600 text-white font-boled'>Clear</button>
                  </div>
                </div>

              </form>
              {
                  tempItems.length >=1 &&
                  <div className='border-2 border-gray-500 rounded-xl mt-5'>
                    <div className='flex items-start  gap-3  w-full px-2'>
                      <b className='w-1/5'>No.</b>
                      <b className='w-1/10'>Qnt</b>
                      <b className='w-1/4'>Unit</b>
                      <b className='w-1/3'>Item</b>
                     </div>
                     {
                       tempItems.map((item) => (
                          <div key={item.id} className='flex px-2 w-full gap-3 items-start border-t border-gray-400'>
                            <p className='w-1/5'>{item.id}</p>
                            <p className='w-1/10'>{item.quan}</p>
                            <p className='w-1/4'>{item.unit}</p>
                            <p className='w-1/3'>{item.item}</p>
                          </div>
                    ))
                  }
                  </div>

                  
              }
              <div className='w-full mt-5  '>
                <button  onClick={submitOrder} className=' cursor-pointer hover:bg-[#365d75ff] transition-all duration-200 bg-[#5b798bff] px-6 mt-4  text-white py-2 rounded-lg w-ful'>Add Order</button>
              </div>          
            </div>
          </div>
        }

        {/* //////////////////////////////////////////// */}
      </div>
      <div className=" border border-gray-500 mt-10 mx-5 rounded-xl overflow-y-scroll h-160">
        <p className='font-bold text-2xl text-center'>All Orders</p>
        {
          orders.map((order) => (
            <div key={order.id} className='flex flex-col gap-3 px-5 py-3'>
              <div className='border rounded-lg px-5 flex flex-col gap-2 py-3'>
                  <div className='flex justify-between px-2'>
                    <p className='font-bold text-lg'>{order.name}</p>
                    <p className='font-semibold'>{order.date}</p>

                  </div>
                  <div className="flex justify-between">
                    <button onClick={() => setShowIndex(order.id)} className='rounded-lg cursor-pointer hover:bg-[#365d75ff]  px-3 py-1.5 bg-[#5b798bff] text-white font-boled'>See Order</button>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 cursor-pointer hover:text-gray-600">
                      <path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clipRule="evenodd" />
                    </svg>
                  </div>
                  
              </div>

            </div>
          ))
        }

        {
          showIdex && 
          <div className=''>
             <div className='flex items-start  gap-3  w-full px-2'>
                      <b className='w-1/5'>No.</b>
                      <b className='w-1/10'>Qnt</b>
                      <b className='w-1/4'>Unit</b>
                      <b className='w-1/3'>Item</b>
                     </div>
            {

              
              selectedOrder?.ordered.map((item) => (
                <div className='border-2 border-gray-500 rounded-xl mt-5'>
                          <div key={item.id} className='flex px-2 w-full gap-3 items-start border-t border-gray-400'>
                            <p className='w-1/5'>{item.id}</p>
                            <p className='w-1/10'>{item.quan}</p>
                            <p className='w-1/4'>{item.unit}</p>
                            <p className='w-1/3'>{item.item}</p>
                          </div>     
                  </div>
              ))
            }
          </div>
        }
      </div>
    </div>
  )
}

export default Orders
