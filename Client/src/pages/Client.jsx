import React, { useContext, useState } from 'react'
import { MainContext } from '../context/MainContext';
import {clients} from "../assets/assets"

const Client = () => {

  const [show, setShow] = useState(false);
  const [confirm, setConfirm] = useState(false);

  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [visible, setVisible] = useState(false)
  const {highlight}  = useContext(MainContext)

  const [users, setUsers] = useState(clients);

   const set = (word, n) => {
      let newer = word.slice(0,n)
      return newer.toUpperCase();
   }

  
   

const handle = () => {
  const data = {
    id: users.length + 1,
    name: name,
    city: city,
    type: type,
    net: 0 
  };

  setUsers(prev => [...prev, data]); 
  setName("");
  setCity("");
  setPhone("");
  setType("");
  setShow(false);
};
   

const controlDelete = (id) =>{
  setUsers(prev => prev.filter(user => user._id !== id));
  setConfirm(false);
}

  return (
    <div className='flex flex-col  px-5 py-3 gap-10 '>
      <div className='w-full items-center flex flex-col border border-light border-gray-400 py-7 rounded-lg'>
        <h1 className='text-2xl text-center font-bold text-[#5b798bff] '>Manage Clients</h1>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-50  rounded-lg px-8 py-10">
                <path d="M5.25 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM2.25 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63 13.067 13.067 0 0 1-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 0 1-.364-.63l-.001-.122ZM18.75 7.5a.75.75 0 0 0-1.5 0v2.25H15a.75.75 0 0 0 0 1.5h2.25v2.25a.75.75 0 0 0 1.5 0v-2.25H21a.75.75 0 0 0 0-1.5h-2.25V7.5Z" />
        </svg>
        {/* needs transition */}
        <div  className='flex w-full ml-10 justify-evenly'>
          <div onClick={() => {setShow(!show)}}>
            {<div>
                { !show ? 
                <button className='border-2 border-[#5b798bff] cursor-pointer hover:bg-[#5b798bff] hover:bg-none hover:text-white transtion-all duration-300 px-2 py-2 rounded-xl flex gap-6'>Add
                <span> 
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </span>
                </button>
                : <button  className='border-2 border-[#5b798bff] cursor-pointer hover:bg-[#5b798bff] font-semibold hover:bg-none hover:text-white transtion-all duration-300 px-2 py-2 rounded-xl flex gap-6'>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z" clipRule="evenodd" />
                  </svg>Close

                </button>
              } 
            </div>}
            
          </div>
          
          <div className='flex gap-2 border-2 border-[#5b798bff] px-3 rounded-xl'>
            <div>
              <button className=' flex items-center gap-2 mt-2 font-bold'>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                    <path fillRule="evenodd" d="M3.75 3.375c0-1.036.84-1.875 1.875-1.875H9a3.75 3.75 0 0 1 3.75 3.75v1.875c0 1.036.84 1.875 1.875 1.875H16.5a3.75 3.75 0 0 1 3.75 3.75v7.875c0 1.035-.84 1.875-1.875 1.875H5.625a1.875 1.875 0 0 1-1.875-1.875V3.375Zm10.5 1.875a5.23 5.23 0 0 0-1.279-3.434 9.768 9.768 0 0 1 6.963 6.963A5.23 5.23 0 0 0 16.5 7.5h-1.875a.375.375 0 0 1-.375-.375V5.25Zm-3.75 5.56c0-1.336-1.616-2.005-2.56-1.06l-.22.22a.75.75 0 0 0 1.06 1.06l.22-.22v1.94h-.75a.75.75 0 0 0 0 1.5H9v3c0 .671.307 1.453 1.068 1.815a4.5 4.5 0 0 0 5.993-2.123c.233-.487.14-1-.136-1.37A1.459 1.459 0 0 0 14.757 15h-.507a.75.75 0 0 0 0 1.5h.349a2.999 2.999 0 0 1-3.887 1.21c-.091-.043-.212-.186-.212-.46v-3h5.25a.75.75 0 1 0 0-1.5H10.5v-1.94Z" clipRule="evenodd" />
                </svg>
                </button>
            </div>
            <div className='flex gap-2 items-center justify-center'>
                <div onClick={() => {setVisible(!visible)}} className='flex gap-2'>
                   {visible ? <span>***********</span>:<span className={`font-bold text-lg ${highlight(10) ? "text-green-600" : "text-red-500"} `}> 1,110,00.00 </span> }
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
          </div>
          
          

          
        </div>
        { show && 
          <div className='mt-5 w-full  bg-transparent bg-opacity-50 flex  '>
            <div className='bg-white flex flex-col mx-4   p-5 rounded-lg '>
              <h2 className='text-xl text-[#5b798bff] font-bold mb-4 text-center'>Add Client</h2>
              <form className='grid grid-cols-2 gap-4 '>
                <input onChange={(e) => setName(e.target.value)} value={name} type="text" placeholder='Client Name' className=' outline-[#5b798bff] border border-gray-300 p-2 rounded-lg' />
                <input onChange={(e) => setCity(e.target.value)} value={city} type="text" placeholder='Client City' className=' outline-[#5b798bff] border border-gray-300 p-2 rounded-lg' />
                <input onChange={(e) => setPhone(e.target.value)} value= {phone} type="tel" placeholder='Client Phone' className=' outline-[#5b798bff] border border-gray-300 p-2 rounded-lg' />
                <select onChange={(e) => setType(e.target.value)} value={type}  className='border border-gray-300 p-2 rounded-lg outline-[#5b798bff] text-gray-600' name="" id="">
                  <option className='bg-[#5b798bff] text-white' value="">Select An Option</option>
                  <option className='border-t border-gray-400 rounded-lg mt-3' value="energy">Energy</option>
                  <option value="smarket">S.Market</option>
                  <option value="personalh">Personal H</option>
                  <option value="personall">Personal L</option>
                </select>
              </form>
              <div onClick={handle} className='w-full mt-5  '>
                <button  type='submit' className=' cursor-pointer hover:bg-[#365d75ff] transition-all duration-200 bg-[#5b798bff] px-6 mt-4  text-white py-2 rounded-lg w-ful'>Add Client</button>
              </div>          
            </div>

          </div>
        }
      </div>         
       
      <div className='border border-light border-gray-500 px-5 py-3 rounded-xl overflow-y-scroll h-[500px] bg-[] overflow-x-auto'>
         <p className='text-xl text-center font-bold'>All Client Lists</p>
         <div className=' border-2 border-gray-600 h-full  px-3 flex flex-col gap-2 py-2 overflow-y-scroll'>
          <div className='flex items-start  gap-3  border-b w-full'>
                    <b className='w-1/8'>No.</b>
                    <b className='w-1/3'>Name</b>
                    <b className='w-1/4'>City</b>
                    <b className='w-1/4'>Type</b>
                    <b className='w-1/9'>Action</b>
          </div>
          
          {
            
            users.sort((a,b )=> a.id-b.id ).map((user,key) => (
              <div key={key} className='flex flex-col gap-3 '>
                  <div className='flex gap-3  border-b w-full'>
                    <p className='font-bold'>{key + 1}</p>
                    <p className='w-1/3 overflow-x-none'>{user.name}</p>
                    <p className='w-1/4 justify-center text-start flex items-start'>{set(user.city,3)}</p>
                    <p className='w-1/4'>{user.type}</p>
                    <p className={`  font-bold  ${highlight(user.net) ? "text-black" : "text-red-500"} `}>{user.net}</p>
                    <svg onClick={() => setConfirm(true)} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 w-1/9 flex items-center justify-center cursor-pointer">
                      <path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clipRule="evenodd" />
                    </svg>
                  </div> 
                      {confirm && (
                      <div className="fixed  w-full h-full top-0 left-0 bg-black/5  flex justify-center items-center z-50">
                        <div className="bg-white flex gap-4 flex-col mx-4 p-5 w-80 rounded-md ">
                          <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl text-[#5b798bff] font-bold">
                              Confirm
                            </h2>
                            <button onClick={() => setConfirm(false)} className='cursor-pointer'>✖</button>
                          </div>
                          <p className='text-gray-500 mb-3'>Do you want to delete this client? Be Careful! If the Client is deleted Its Informations also be deleted!</p>
                          <div className="flex gap-2">
                              <button
                                onClick={() => controlDelete(user._id)}
                                type="submit"
                                className="flex-1 rounded-lg cursor-pointer hover:bg-[#365d75ff] w-full px-3 py-1.5 bg-[#5b798bff] text-white font-bold"
                              >
                                Confirm
                              </button>
                              <button
                                onClick={() => setConfirm(false)}
                                type="button"
                                className="flex-1 rounded-lg cursor-pointer hover:bg-red-700 w-full px-3 py-1.5 bg-red-600 text-white font-bold"
                              >
                                Cancel
                              </button>
                            </div>

                        </div>
                      </div>
    )}       
              </div>
            ))
          }
         
         </div>
      </div>
 
    </div>
  )
}

export default Client