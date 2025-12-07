import Sidebar from '@/components/Sidebar'
import React from 'react'

function RenderingLayout({ children}) {

    const sidebarMenu=[
        {name: 'clientside', path: '/rendering/clientside'},
        {name: 'swr', path: '/rendering/swr'},
        {name: 'serverside', path: '/rendering/serverside'},
    ]
    return (
        <div className='h-[calc(100vh-56px)] flex bg-green-500 '>
            <div className='w-[15%] bg-blue-600'>
                <Sidebar sidebarMenu= {sidebarMenu} />
            </div>
            <div className='w-[85%] border p-4'>
                { children }
            </div>

        </div>
    )
}

export default RenderingLayout
