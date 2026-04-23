import React, { useState } from 'react';


const Todolist = () => {
    const [tasks, setTasks] = useState("");
    const [list, setList] = useState([]);
    const [error, setError] = useState("");

    const addTaks = (e) => {
        if (e.key === "Enter" && tasks.trim() !== "") {
            if (tasks.trim().length < 3) {
                setError("La tarea debe tener al menos 3 caracteres");
                return;
            }
            setError("");
            const newList = [...list, tasks];
            setList(newList);
            setTasks("");
        }
    };

    const deleteTask = (index) => {
        console.log("Eliminando tarea en índice:", index);

        const newList = list.filter((_, i) => i !== index);
        setList(newList);

        console.log("Lista después de eliminación:", newList);      

    };

    return (
        <>
            <h1 className="text-center">Nueva lista</h1>
            <input 
                className='form-control'
                value={tasks}
                onChange={(e) => setTasks(e.target.value)}
                onKeyDown={addTaks}
            />
            {error && (
                <div className="alert alert-danger mt-2" role="alert">
                    {error}
                </div>
            )}
            <ul className="list-group mt-3">
                {list.map((task, index) => ( 
                    <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                        {task}
                        <span style={{cursor: "pointer"}} onClick={() => deleteTask(index)}>
                            x
                        </span>
                    </li>
                ))}
            </ul>
        </>
    );
};
export default Todolist;