import React, { useState } from 'react'
import UserDisplay from '../components/UserDisplay'
import { clients } from '../assets/assets'

const SMarket = () => {

  const selectedSmarket = clients.filter((client) => (client.type === "smarket"))

  const [sMarket, setSMarket] = useState(selectedSmarket)


  return (
    <div className='flex flex-col gap-3'>
      {
        sMarket.map((user,index) => (
          <div key={index} className='px-8 '>
            <UserDisplay name={user.name} idx={index + 1} type={user.type} id={user._id}  net={user.balance} city={user.city}/>
          </div>
        ))
      }
    </div>
  )
}

export default SMarket
