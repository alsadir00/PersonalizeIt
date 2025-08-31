import React, { useContext } from 'react'
import { MainContext } from '../context/MainContext'
import { Link } from 'react-router-dom'

const UserDisplay = ({name, type, id, idx, city, net}) => {

  const {highlight} = useContext(MainContext)



  return (
    <Link to={`/${type}/${id}`} className='w-full border  border-gray-400 rounded-xl px-5 py-3 flex flex-col gap-3 hover:-translate-y-1 transition-all duration-200 cursor-pointer'>
        <div className='flex justify-between items-center'>
            <p className='font-bold text-lg'>
              <span className='mr-2'>{`${idx})` }</span>
              {name}
            </p>
            <button className={` ${highlight(net) ? "text-green-600" : "text-red-500"} border px-3 py-1 rounded-full font-bold `}>{net}</button>
        </div>
        <p className='text-gray-600 '>{city}</p>

      
    </Link>
  )
}

export default UserDisplay
