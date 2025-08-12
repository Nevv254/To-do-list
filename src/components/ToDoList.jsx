import React, { useState } from 'react';

function TodoList() {
    const [tasks, setTasks] = useState([
        { text: "Learn React", completed: false },
        { text: "Revise React", completed: false },
        { text: "Do React capstone", completed: false },
    ]);
    const [newTask, setNewTask] = useState("");
    const [editIndex, setEditIndex] = useState(null);
    const [search, setSearch] = useState('');

    function handleInputChange(event) {
        setNewTask(event.target.value);
    }

    function addTask() {
        if (newTask !== "") {
            const taskObj = { text: newTask.trim(), completed: false };
            setTasks(tasks => [...tasks, taskObj]);
            setNewTask("");
        }
    }

    function deleteTask(index) {
        const currentTasks = tasks.filter((_, i) => i !== index);
        setTasks(currentTasks);
    }

    function editTask(index) {
        setEditIndex(index);
        setNewTask(tasks[index].text);
    }

    function saveEdit() {
        if (newTask.trim() !== "") {
            const updated = [...tasks];
            updated[editIndex] = { ...updated[editIndex], text: newTask.trim() };
            setTasks(updated);
            setEditIndex(null);
            setNewTask("");
        }
    }

    const toggleComplete = (index) => {
        setTasks(
            tasks.map((task, i) =>
                i === index ? { ...task, completed: !task.completed } : task
            )
        );
    };

    const handleSearch = (event) => {
        setSearch(event.target.value);
    };

    const filteredTasks = tasks.filter(task =>
        task.text.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-sky-100 to-indigo-100 flex items-center justify-center p-6">
            <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl p-8">
                <h1 className="text-3xl font-extrabold mb-6 text-center text-indigo-700">To-Do List</h1>

                {/* Input Section */}
                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                    <input
                        type="text"
                        placeholder="Enter a task..."
                        className="flex-1 px-4 py-2 border border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all duration-200"
                        value={newTask}
                        onChange={handleInputChange}
                    />
                    {editIndex !== null ? (
                        <button
                            className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg transition-all duration-200"
                            onClick={saveEdit}
                        >
                            Save
                        </button>
                    ) : (
                        <button
                            className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg transition-all duration-200"
                            onClick={addTask}
                        >
                            Add
                        </button>
                    )}
                </div>

                {/* Search Section */}
                <div className="mb-6">
                    <input
                        type="text"
                        placeholder="Looking for a task?"
                        className="w-full border border-indigo-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                        value={search}
                        onChange={handleSearch}
                    />
                </div>

                {/* Task List */}
                <ol className="space-y-3">
                    {filteredTasks.map((task, index) => (
                        <li
                            key={index}
                            className={`flex justify-between items-center px-4 py-3 rounded-lg shadow-sm border ${
                                task.completed
                                    ? 'bg-emerald-100 border-emerald-300'
                                    : 'bg-sky-50 border-sky-200'
                            }`}
                        >
                            <div
                                className={`flex-1 font-medium ${
                                    task.completed ? 'line-through text-emerald-600' : 'text-gray-800'
                                }`}
                            >
                                {task.text}
                            </div>
                            <div className="flex gap-2 ml-4">
                                <button
                                    onClick={() => editTask(index)}
                                    className="bg-purple-500 hover:bg-purple-600 text-white text-sm px-3 py-1 rounded-lg transition-all duration-200"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => deleteTask(index)}
                                    className="bg-rose-500 hover:bg-rose-600 text-white text-sm px-3 py-1 rounded-lg transition-all duration-200"
                                >
                                    Delete
                                </button>
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => toggleComplete(index)}
                                    className="w-5 h-5 accent-emerald-500 cursor-pointer"
                                />
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
}

export default TodoList;
