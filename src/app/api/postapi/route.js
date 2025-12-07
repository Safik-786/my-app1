import connectDB from "@/lib/connectDB";
import Post from "@/models/posts";
import { NextResponse } from "next/server";

export async function GET(req) {
    try {
        await connectDB()
        // Correct way to create and save a post
        // const newPost = new Post({
        //     title: "Safik", 
        //     body: "lorem34"
        // });

        // const savedPost = await newPost.save();

        const data = await Post.find({})

        return NextResponse.json({ msg: "Database Connected Successfully...", data: data }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ msg: "Something went wrong in Connection" }, { status: 400 })
    }
}



export const POST = async (request) => {
    let resp = await request.json()
    const newPost = new Post(resp);

    const savedPost = await newPost.save();
    return NextResponse.json({ status: "success", message: "Hello i am post api at route api/postApi", data: resp }, { status: 201 })
}



