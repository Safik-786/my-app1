"use client"

import Link from 'next/link'
import React, { use, useEffect, useState } from 'react'

function page() {
    const [users, setUsers] = useState([])
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(res => res.json())
            .then(data => setUsers(data))
    }, [])
    return (
        <div className='h-full overflow-y-auto grid grid-cols-2 gap-4'>
            {
                users.map((user, key) => {
                    return <Link href={`/rendering/swr/${user.id}`} key={key} className='border p-4  w-full mx-auto'>
                        <h2 className='font-bold'>{user.name}</h2>
                        <p>{user.email}</p>
                        <p>{user.phone}</p>
                    </Link>
                })
            }
        </div>
    )
}

export default page
