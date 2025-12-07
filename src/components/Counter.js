"use client"


import React, { useState } from 'react'

function Counter() {
    const [data, setData]= useState(0)
  return (
    <div className='border py-10 my-5 w-[500px] mx-auto text-center'>
      <h2>{data}</h2>
      <button  className='border-1 px-2 py-1 bg-orange-400 rounded me-5' onClick={()=> setData(data-1)}>Decrease</button>
      <button className='border-1 px-2 py-1 bg-green-400 rounded' onClick={()=> setData(data+1)}>Increase</button>
    </div>
  )
}

export default Counter
