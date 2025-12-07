import Sidebar from '@/components/Sidebar'
import React from 'react'

function RouteLayout({ children}) {



    const sidebarMenu=[
        {name: 'Dynamicurl', path: '/routing/dynamicurl/5'},
        {name: 'Catchall', path: '/routing/catchall'},
        {name: 'Parallel Route', path: '/routing/parallelroute'},
    ]
    return (
        <div className='h-[calc(100vh-56px)] flex bg-green-500 '>
            <div className='w-[15%] bg-red-600'>
                <Sidebar sidebarMenu={sidebarMenu}/>
            </div>
            <div className='w-[85%] border'>
                { children }
            </div>

        </div>
    )
}

export default RouteLayout
