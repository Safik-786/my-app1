import { NextResponse } from 'next/server';
import connectDB from '@/lib/connectDB';
import Todo from '@/models/Todo';

// GET all todos
export async function GET() {
    try {
        await connectDB();
        const todos = await Todo.find({}).sort({ createdAt: -1 });
        return NextResponse.json(
            { data: todos },
            { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch todos' },
            { status: 500 }
        );
    }
}

// CREATE a new todo
export async function POST(request) {
    try {
        await connectDB();
        const body = await request.json();

        if (!body.title) {
            return NextResponse.json(
                { error: 'Title is required' },
                { status: 400 }
            );
        }
        const todo = await Todo.create({
            title: body.title,
            completed: false,
        });

        return NextResponse.json(todo, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to create todo'+ error },
            { status: 500 }
        );
    }
}