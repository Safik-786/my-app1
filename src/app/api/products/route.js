import Header from "@/components/Header";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(request) {

    // How to get headers
    const requestHeader = new Headers(request.headers) //or clg(request.headers)

    // Get url query parameter
    const { searchParams } = new URL(request.url)   // searchParams this name be predefined
    // console.log("searchParams=", searchParams)
    // console.log("searchParams.get('name')=  ", searchParams.get("name"),searchParams.get("age") )

    // Get Cookies
    // const cookie1= request.cookies
    // console.log("cookie1= ", cookie1)
    // const cookie2= cookies()   // import from the next.js
    // console.log("cookie2= ", cookie2)

    // Send Response purpose
    // console.log(request)
    return NextResponse.json({ status: "success", message: "Hello i am get api at route api/products" })
}


export async function POST(req) {
// Get Data from the post request or form
    let res= await req.json()
    // console.log("Response JSON= ", res)

// Another way to get form data. Notes- in post man send data via FormData not via form-url....
    // let formData= await req.formData()
    // console.log(formData)
    // console.log(formData.get('name'))
    // console.log(formData.get('age'))
    // // Convert FormData to a plain object
    //     const data = {};
    //     for (const [key, value] of formData.entries()) {
    //         data[key] = value;
    //     }

    // console.log(req)
    return NextResponse.json({ status: "success", message: "Hello i am post api at route api/products", data: res || data }, {status:201})
}

