import React from 'react'
import { useState } from 'react'

const AddAdmin = () => {
  const [phone , setPhone] = useState("")
  const [password , setPassword] = useState("")
  const [name , setName] = useState("")
  const submit = (e) =>{
    // e.preventDefault()
    let data= {
      phone,
      password,
      name
    }
    setPassword('')
    setPhone("")
    setName("'")
    console.log(data);
    

  }

  return (
    <div className=''>
      <div className='flex justify-center py-8 items-center'>
        <div className=' rounded-xl bg-gray-400/50 w-80  flex flex-col items-center justify-center gap-2  h-80 w-40   '>
            <input
                required
                onChange={(e) =>
                  setName(e.target.value)
                }
                value={name}
                type="text"
                placeholder="Name"
                className="bg-transparent mx-5 outline-[#5b798bff] border-2 border-gray-500  p-2 rounded-lg"
              />
          <input
                required
                onChange={(e) =>
                  setPhone(e.target.value)
                }
                value={phone}
                type="text"
                placeholder="Phone Number"
                className="bg-transparent mx-5 outline-[#5b798bff] border-2 border-gray-500  p-2 rounded-lg"
              />
            <input
                required
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                value={password}
                type="text"
                placeholder="Password"
                className="outline-[#5b798bff] bg-transparent border-2 border-gray-500 p-2 rounded-lg"
              />
              <button
                  type='submit'
                  onClick={submit}
                  className="  px-14 rounded-lg  cursor-pointer hover:bg-[#365d75ff]  px-3 py-1.5 bg-[#5b798bff] text-white font-bold"
                >
                  Add Admin
                </button>
      </div> 
      </div>

    </div>
  )
}

export default AddAdmin
