import Link from 'next/link'
import React from 'react'

function Header() {
  return (
    <>
      <header className='flex gap-x-10 py-4 shadow-lg text-black  px-10 bg-lime-300'>
        <Link href={`/routing`}>Routing </Link>
        <Link href={`/rendering`}>Rendering </Link>
        <Link href={`/products`}>Products</Link>
        <Link href={`/parallelRoots`}>Parallel Roots</Link>
        <Link href={`/dashboard`}>DashBoard </Link>
        <Link href={`/images`}>Images </Link>
        <Link href={`/api`}>api Backend </Link>
        <Link href={`/postdataform`}>api testing Fontend </Link>
        <Link href={`/gridbg`}>Grid </Link>
        <Link href={`/todos`}>Todo </Link>
      </header>
    </>
  )
}

export default Header
