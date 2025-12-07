import DisplayTodoData from "@/components/todos/DisplayTodoData";
import TodoForm from "@/components/todos/TodoForm";

async function getTodos() {
    const res = await fetch(`http://localhost:3000/api/todos`, { 
        cache: 'no-store' 
    });
    if (!res.ok) {
        throw new Error('Failed to fetch todos');
    }
    return res.json();
}

export default async function TodoPage() {
    const todos = await getTodos();
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-6">Todo List</h1>
            <TodoForm />
            <DisplayTodoData todos={todos.data} />
        </div>
    );
}