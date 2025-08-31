import React, { useContext, useState } from 'react'
import { MainContext } from '../context/MainContext'

const Page = () => {

  const [visible, setVisible] = useState(false)
  const [show, setShow] = useState(false)
  const [reason, setReason] = useState("")
  const [remark, setRemark] = useState("")
  const [amount, setAmount] = useState(null)
  const [action, setAction] = useState("")
  const {highlight} = useContext(MainContext)

  const client = {
    id: 2,
    name: "Abdurehim Ahmed",
    city: "Homosha",
    transactions: [],
    net: 122,


  }


  const add = () => {

  }
  const cancel = ()=> {
      setAction(""),
      setAmount(null),
      setRemark(""),
      setReason(""),
      setShow(false)

  }


  return (
    <div>
        {/* header */}
        <div>
          <div className=' flex flex-col gap-5 border-2 border-[#5b798bff] rounded-xl py-3 px-5 mx-8'>
            <h1 className='text-center text-4xl font-bold text-[#5b798bff]'>{client.name}</h1>
            <div className='flex gap-2 items-center justify-center'>
                    <div className='border h-9 border-[#5b798bff] px-3 py-1 rounded-md flex items-center gap-2 cursor-pointer hover:bg-[#008080] hover:text-white hover:border-none transition-all duration-300'>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z" />
                          </svg>
                          <span> Net Total: </span>
                    </div>
                    <div onClick={() => {setVisible(!visible)}} className='flex gap-2'>
                      {visible ? <span>***********</span>:<span className={`font-bold text-lg ${highlight(client.net) ? "text-green-600" : "text-red-500"} `}> {client.net}.00</span> }
                      { visible ?
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 cursor-pointer">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        </svg>
                      :<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 cursor-pointer">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                        </svg>
                      
                      }
                    </div>      
            </div>
            <div className='flex  gap-2 items-center justify-between'>
                  <p className='border border-gray-500 rounded-xl border-2 border-[#5b798bff] font-bold px-3 py-2'>{new Date().toLocaleDateString()}</p>
                  <p onClick={() => setShow(true)} className='border flex cursor-pointer gap-2 border-gray-500 rounded-xl font-bold px-3 py-2 border-2 border-[#5b798bff] hover:bg-[#5b798bff] hover:border-none hover:text-white transtion-all duration-300'>
                    Add
                    <span> 
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                      </svg>
                    </span>
                  </p>
            </div>
          </div>
        </div>
        {/* transaction adding */}
        { show &&
          <div className=" absolute w-full h-full top-0 left-0 bg-black/50 flex justify-center items-center">
              <div className="bg-white flex flex-col mx-4 p-5 w-80 rounded-lg">
                <div className="flex justify-center">
                  <h2 className="w-2/3 text-xl text-[#5b798bff] font-bold mb-4 text-end">
                    Take Transaction
                  </h2>
                  <button onClick={() => { 
                    setAction(""),
                    setAmount(null),
                    setRemark(""),
                    setReason(""),
                    setShow(false)
                  }} 
                  className='w-1/3 flex justify-end ' >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-8 cursor-pointer hover:text-[#5b798bff]">
                      <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>

                <form className="flex flex-col gap-3">
                    <input
                      required
                      onChange={(e) => setAmount(e.target.value)}
                      value={amount}
                      type="Number"
                      placeholder="Amount"
                      className="outline-[#5b798bff] border border-gray-300 p-2 rounded-lg"
                    />
                    <input
                      required
                      onChange={(e) => setReason(e.target.value)}
                      value={reason}
                      type="text"
                      placeholder="Remark"
                      className="outline-[#5b798bff] border border-gray-300 p-2 rounded-lg"
                    />
                    <select
                      required
                      onChange={(e) => setAction(e.target.value)}
                      value={action}
                      className="border font-bold border-gray-300 p-2 rounded-lg outline-[#5b798bff] text-gray-600"
                    >
                      <option className='font-bold' value="">Transaction Type</option>
                      <option value="add">
                        + Add
                      </option>
                      <option value="minus">
                        - Minus
                      </option>
                    </select>
                    <input
                        required
                        onChange={(e) => setRemark(e.target.value)}
                        value={remark}
                        type="text"
                        placeholder="Client Name"
                        className="w-full outline-[#5b798bff] border border-gray-300 p-2 rounded-lg"
                      />
                    <div className="flex gap-2">
                      <button
                        onClick={add}
                        className="flex-4 rounded-lg cursor-pointer hover:bg-[#365d75ff] w-full px-3 py-1.5 bg-[#5b798bff] text-white font-bold"
                      >
                        Add
                      </button>
                      <button
                        onClick={cancel}
                        className=" flex-1 rounded-lg cursor-pointer hover:bg-red-700 w-full px-3 py-1.5 bg-red-600 text-white font-bold"
                      >
                        Cancel
                      </button>
                    </div>
                </form>
              </div>
          </div>
        }
        
        {/* transactions */}
        <div className='flex flex-col gap-5'>
          

        </div>
    </div>
  )
}

export default Page
