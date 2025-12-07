import { NextResponse } from "next/server"

export async function GET(req) {
    // user for the secure the key of the premium api like open ai api etc
    // 1. Security purposes
    // 2. Have Limited Access so fetch once stored into our Database
    const resp= await fetch("https://jsonplaceholder.typicode.com/posts", {
        headers:{
            "Content-Type":"application/json"
        }
    })
    const posts= await resp.json()
    return NextResponse.json({data: posts})
}


