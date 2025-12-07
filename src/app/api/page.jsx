import Link from 'next/link'
import React from 'react'

function page() {
  return (
    <div>
                <button className='px-2 py-1 text-white hover:bg-pink-700 border bg-pink-500 rounded mx-3'><Link href={`/api/postapi`}>postapi </Link></button> 
                <button className='px-2 py-1 text-white hover:bg-pink-700 border bg-pink-500 rounded mx-3'><Link href={`/api/products`}>products </Link> </button>
                <button className='px-2 py-1 text-white hover:bg-pink-700 border bg-pink-500 rounded mx-3'><Link href={`/api/vlog/posts`}>vlog </Link> </button>
        
    </div>
  )
}

export default page
