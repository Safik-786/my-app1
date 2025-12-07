"use client"

import React, { useEffect, useState } from 'react'
function GetPostFormApi() {
    const [formData, setFormData] = useState({ title: "", body: "" })

    const [data, setData] = useState([])

    const fetchData = async () => {
        const resp = await fetch("http://localhost:3000/api/postapi")
        const apidata = await resp.json()
        console.log("Data from Api call", apidata)
        setData(apidata.data)
    }
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => {
            return { ...prev, [name]: value }
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const header = {
            'Content-Type': 'application/json', // For sending JSON data
        }
        const response = await fetch("http://localhost:3000/api/postapi", {
            method: 'POST',
            headers: header,
            body: JSON.stringify(formData)
        })
        const respdata = await response.json()

        console.log("response= ", respdata)
        setFormData({ title: "", body: "" })
        fetchData()
    }



    useEffect(() => {
        fetchData()
    }, [])
    return (
        <div className='flex justify-evenly   '>
            <form className='w-[300px] mb-5 ' action="" onSubmit={handleSubmit}>
                <h2 className='text-xl my-8 py-3 text-center  bg-pink-300 border border-pink-900'>Send Data to Api</h2>
                <label htmlFor="">Post Title:</label>
                <input className='border border-gray-900 text-black rounded mx-3' required type="text" name="title" onChange={handleChange} value={formData.title} id="" /><br /><br />
                <label htmlFor="">Post Body:</label>
                <input className='border border-gray-900 rounded mx-3' required type="text" name="body" onChange={handleChange} value={formData.body} id="" /><br /> <br />
                <input className='border block mx-auto w-[100%] px-2 py-1 bg-blue-500 hover:bg-green-700  rounded' type="submit" value="submit" />
            </form>
            <div className='w-[300px]   '>
                <h2 className='text-2xl text-center '>Show Datails</h2>
                {
                    [...data].reverse().map((item, i) => {
                        return (
                            <ul key={i} className={`px-5 py-2 my-2 ${i % 2 == 0 ? "bg-red-400" : "bg-green-500"} `}>
                                <li>title: {item.title}</li>
                                <li>description: {item.body}</li>
                            </ul>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default GetPostFormApi
