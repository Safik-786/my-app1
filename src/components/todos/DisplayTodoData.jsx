// 'use client';

// import { useState } from 'react';

// export default function DisplayTodoData({ todos: initialTodos }) {
//     const [todos, setTodos] = useState(initialTodos);
//     const [editingId, setEditingId] = useState(null);
//     const [editTitle, setEditTitle] = useState('');

//     // Handle toggle complete
//     const handleToggle = async (id, completed) => {
//         const originalTodos = [...todos];
//         // Optimistic update
//         setTodos(todos.map(todo => 
//             todo._id === id ? { ...todo, completed: !completed } : todo
//         ));

//         try {
//             const response = await fetch(`/api/todos/${id}`, {
//                 method: 'PATCH',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({ completed: !completed }),
//             });

//             if (!response.ok) {
//                 throw new Error('Failed to update');
//             }
//         } catch (error) {
//             // Rollback on error
//             setTodos(originalTodos);
//             alert('Failed to update todo');
//         }
//     };

//     // Start editing
//     const startEdit = (todo) => {
//         setEditingId(todo._id);
//         setEditTitle(todo.title);
//     };

//     // Save edit
//     const saveEdit = async (id) => {
//         if (!editTitle.trim()) return;

//         const originalTodos = [...todos];
        
//         // Optimistic update
//         setTodos(todos.map(todo => 
//             todo._id === id ? { ...todo, title: editTitle } : todo
//         ));

//         try {
//             const response = await fetch(`/api/todos/${id}`, {
//                 method: 'PATCH',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({ title: editTitle }),
//             });

//             if (!response.ok) {
//                 throw new Error('Failed to update');
//             }
//         } catch (error) {
//             // Rollback on error
//             setTodos(originalTodos);
//             alert('Failed to update todo');
//         }

//         setEditingId(null);
//         setEditTitle('');
//     };

//     // Cancel edit
//     const cancelEdit = () => {
//         setEditingId(null);
//         setEditTitle('');
//     };

//     // Delete todo
//     const handleDelete = async (id) => {
//         if (!confirm('Are you sure you want to delete this todo?')) {
//             return;
//         }

//         const originalTodos = [...todos];
        
//         // Optimistic update
//         setTodos(todos.filter(todo => todo._id !== id));

//         try {
//             const response = await fetch(`/api/todos/${id}`, {
//                 method: 'DELETE',
//             });

//             if (!response.ok) {
//                 throw new Error('Failed to delete');
//             }
//         } catch (error) {
//             // Rollback on error
//             setTodos(originalTodos);
//             alert('Failed to delete todo');
//         }
//     };

//     if (!todos || todos.length === 0) {
//         return <p className="text-gray-500">No todos found. Add one above!</p>;
//     }

//     return (
//         <div className="space-y-3">
//             {todos.map((todo) => (
//                 <div key={todo._id} className="flex items-center justify-between p-3 border rounded">
//                     <div className="flex items-center gap-3 flex-1">
//                         <input
//                             type="checkbox"
//                             checked={todo.completed}
//                             onChange={() => handleToggle(todo._id, todo.completed)}
//                             className="h-4 w-4"
//                         />
                        
//                         {editingId === todo._id ? (
//                             <input
//                                 type="text"
//                                 value={editTitle}
//                                 onChange={(e) => setEditTitle(e.target.value)}
//                                 className="flex-1 px-2 py-1 border rounded"
//                                 onKeyDown={(e) => {
//                                     if (e.key === 'Enter') saveEdit(todo._id);
//                                     if (e.key === 'Escape') cancelEdit();
//                                 }}
//                                 autoFocus
//                             />
//                         ) : (
//                             <span className={`flex-1 ${todo.completed ? 'line-through text-gray-500' : ''}`}>
//                                 {todo.title}
//                             </span>
//                         )}
//                     </div>
                    
//                     <div className="flex gap-2">
//                         {editingId === todo._id ? (
//                             <>
//                                 <button
//                                     onClick={() => saveEdit(todo._id)}
//                                     className="px-2 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600"
//                                 >
//                                     Save
//                                 </button>
//                                 <button
//                                     onClick={cancelEdit}
//                                     className="px-2 py-1 text-sm bg-gray-500 text-white rounded hover:bg-gray-600"
//                                 >
//                                     Cancel
//                                 </button>
//                             </>
//                         ) : (
//                             <>
//                                 <button
//                                     onClick={() => startEdit(todo)}
//                                     className="px-2 py-1 text-sm bg-yellow-500 text-white rounded hover:bg-yellow-600"
//                                 >
//                                     Edit
//                                 </button>
//                                 <button
//                                     onClick={() => handleDelete(todo._id)}
//                                     className="px-2 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
//                                 >
//                                     Delete
//                                 </button>
//                             </>
//                         )}
//                     </div>
//                 </div>
//             ))}
//         </div>
//     );
// }



// UseUptimistic




'use client';

import { useState, useOptimistic, useTransition } from 'react';

export default function DisplayTodoData({ todos: initialTodos }) {
    const [todos, setTodos] = useState(initialTodos);
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState('');
    const [isPending, startTransition] = useTransition();

    // Use useOptimistic for optimistic updates
    const [optimisticTodos, addOptimistic] = useOptimistic(
        todos,
        (state, action) => {
            switch (action.type) {
                case 'toggle':
                    return state.map(todo =>
                        todo._id === action.id
                            ? { ...todo, completed: action.completed }
                            : todo
                    );
                case 'edit':
                    return state.map(todo =>
                        todo._id === action.id
                            ? { ...todo, title: action.title }
                            : todo
                    );
                case 'delete':
                    return state.filter(todo => todo._id !== action.id);
                default:
                    return state;
            }
        }
    );

    // Handle toggle complete
    const handleToggle = async (id, completed) => {
        startTransition(async () => {
            // Optimistic update
            addOptimistic({
                type: 'toggle',
                id,
                completed: !completed
            });

            try {
                const response = await fetch(`/api/todos/${id}`, {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ completed: !completed }),
                });

                if (!response.ok) {
                    throw new Error('Failed to update');
                }

                // Update real state with server response
                const updatedTodo = await response.json();
                setTodos(todos.map(todo =>
                    todo._id === id ? updatedTodo : todo
                ));
            } catch (error) {
                // Error is handled by the UI automatically
                console.error('Failed to update todo:', error);
            }
        });
    };

    // Start editing
    const startEdit = (todo) => {
        setEditingId(todo._id);
        setEditTitle(todo.title);
    };

    // Save edit
    const saveEdit = async (id) => {
        if (!editTitle.trim()) return;

        startTransition(async () => {
            // Optimistic update
            addOptimistic({
                type: 'edit',
                id,
                title: editTitle
            });

            try {
                const response = await fetch(`/api/todos/${id}`, {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ title: editTitle }),
                });

                if (!response.ok) {
                    throw new Error('Failed to update');
                }

                // Update real state with server response
                const updatedTodo = await response.json();
                setTodos(todos.map(todo =>
                    todo._id === id ? updatedTodo : todo
                ));
            } catch (error) {
                console.error('Failed to update todo:', error);
            }

            setEditingId(null);
            setEditTitle('');
        });
    };

    // Cancel edit
    const cancelEdit = () => {
        setEditingId(null);
        setEditTitle('');
    };

    // Delete todo
    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this todo?')) {
            return;
        }

        startTransition(async () => {
            // Optimistic update
            addOptimistic({
                type: 'delete',
                id
            });

            try {
                const response = await fetch(`/api/todos/${id}`, {
                    method: 'DELETE',
                });

                if (!response.ok) {
                    throw new Error('Failed to delete');
                }

                // Update real state
                setTodos(todos.filter(todo => todo._id !== id));
            } catch (error) {
                console.error('Failed to delete todo:', error);
            }
        });
    };

    // Use optimisticTodos for rendering
    const displayTodos = optimisticTodos;

    if (!displayTodos || displayTodos.length === 0) {
        return <p className="text-gray-500">No todos found. Add one above!</p>;
    }

    return (
        <div className="space-y-3">
            {displayTodos.map((todo) => (
                <div 
                    key={todo._id} 
                    className={`flex items-center justify-between p-3 border rounded ${
                        isPending ? 'opacity-50' : ''
                    }`}
                >
                    <div className="flex items-center gap-3 flex-1">
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => handleToggle(todo._id, todo.completed)}
                            className="h-4 w-4"
                            disabled={isPending}
                        />
                        
                        {editingId === todo._id ? (
                            <input
                                type="text"
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                                className="flex-1 px-2 py-1 border rounded"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') saveEdit(todo._id);
                                    if (e.key === 'Escape') cancelEdit();
                                }}
                                autoFocus
                                disabled={isPending}
                            />
                        ) : (
                            <span className={`flex-1 ${todo.completed ? 'line-through text-gray-500' : ''}`}>
                                {todo.title}
                            </span>
                        )}
                    </div>
                    
                    <div className="flex gap-2">
                        {editingId === todo._id ? (
                            <>
                                <button
                                    onClick={() => saveEdit(todo._id)}
                                    className="px-2 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
                                    disabled={isPending}
                                >
                                    Save
                                </button>
                                <button
                                    onClick={cancelEdit}
                                    className="px-2 py-1 text-sm bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50"
                                    disabled={isPending}
                                >
                                    Cancel
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={() => startEdit(todo)}
                                    className="px-2 py-1 text-sm bg-yellow-500 text-white rounded hover:bg-yellow-600 disabled:opacity-50"
                                    disabled={isPending}
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(todo._id)}
                                    className="px-2 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
                                    disabled={isPending}
                                >
                                    Delete
                                </button>
                            </>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}