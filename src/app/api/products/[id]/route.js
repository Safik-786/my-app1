import { NextResponse } from "next/server"

export const GET = async (req, context) => {

    // How to get Dynamic params
    console.log("context= ", context)
    console.log("context= ", context.params)
    // console.log(req)
    return NextResponse.json({ status: "success", message: "Hello i am get api at dynamic route api/products/:id", id: context.params.id })
}