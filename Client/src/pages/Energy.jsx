import React, { useState } from 'react'
import UserDisplay from '../components/UserDisplay'
import {clients} from '../assets/assets'

const Energy = () => {


  const selectEnergy = clients.filter((client) => client.type === 'energy')


  const [energy, setEnergy] = useState(selectEnergy)


  return (
    <div className='flex flex-col gap-3'>
      {
        energy.map((user,key) => (
          <div key={user._id} className='px-8 '>
            <UserDisplay name={user.name} idx={key +1} type={user.type}  id={user._id}   net={user.balance} city={user.city}/>
          </div>
        ))
      }
    </div>
  )
}

export default Energy
