import Link from 'next/link'
import React from 'react'

function Sidebar({sidebarMenu}) {
    return (
        <div className='h-full flex flex-col  p-4 '>
            {
                sidebarMenu?.map((menu, index) => (
                    <Link key={index} href={menu.path} className='border-b p-2'>{menu.name}</Link>
                ))
            }
        </div>
    )
}

export default Sidebar
