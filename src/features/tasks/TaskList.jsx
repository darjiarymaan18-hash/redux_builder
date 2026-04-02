import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteTask, fetchTasks } from "./taskSlice";
import Loader from "../../components/Loader";

function TaskList() {

  const { tasks, loading } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();
  
 
  useEffect(()  => {   
    dispatch(fetchTasks());      
  },[dispatch]);

  if (loading) return <Loader/>;

    
  return (
    <div>
      <h2>Task List</h2>

      {tasks.map((task) => (
        <div key={task.id}>
          <span>{task.text}</span>
          <button onClick={() => dispatch(deleteTask(task.id))}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;   


