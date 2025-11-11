import React, { useEffect, useState } from "react";
import "./index.css";
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
import "./index.css"
const Content = () => {
  let [task, setTask] = useState([]);
  let [add, setAdd] = useState(false);
  let [title, setTitle] = useState();
  let [description, setDescription] = useState();
  let [updateId, setUpdateId] = useState();
  let[updateTitle,setUpdateTitle]=useState();
  let[updateDescription,setUpdateDescription]=useState();
  let[showPending,setShowPending]=useState(false)
  useEffect(() => {
    fetch("http://localhost:8000/view/", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => setTask(data))
      .catch((err) => console.log(err));
  }, []);
  let handleAdd = () => {
    setAdd(true);
  };

  let handleCreate = () => {
    fetch("http://localhost:8000/view/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, description }),
    })
      .then((res) => res.json())
      .then((data) => {
        setTask([...task, data]);
      })
      .catch((err) => console.log(err));
  };
  let handleDelete = (id) => {
    fetch(`http://localhost:8000/edit/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        if (res.ok) {
          let newtask = task.filter((item) => item.id != id);
          setTask(newtask);
        } else {
          console.log("Failed to delete");
        }
      })
      .catch((err) => console.log(err));
  };
  let handleUpdate = (e) => {
  // prevent page reload
  fetch(`http://localhost:8000/edit/${updateId}`, {
    method: "PUT", // use PUT or PATCH
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title: updateTitle, description: updateDescription }),
  })
    .then((res) => res.json())
    .then((data) => {
      const updatedTasks = task.map((item) =>
        item.id === updateId ? data : item
      );
      setTask(updatedTasks);
      setUpdateId(null); // close update form
      setUpdateTitle("");
      setUpdateDescription("");
    })
    .catch((err) => console.log(err));
};

const handlePending = (id, currentStatus) => {
    fetch(`http://localhost:8000/edit/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !currentStatus }),
    })
      .then((res) => res.json())
      .then((data) => {
        const updatedTasks = task.map((item) =>
          item.id === id ? data : item
        );
        setTask(updatedTasks);
      })
      .catch((err) => console.log(err));
  };
  const displayedTasks = showPending ? task.filter((item) => !item.completed)
    : task;
  return (
    <div className="content-cls">
      <div className="buttons">
        <button onClick={()=>setShowPending(false)}>All Tasks</button>
        <button onClick={()=>setShowPending(true)}>Pending Tasks</button>
        <button onClick={handleAdd}>Add Task</button>
      </div>

      {displayedTasks.length > 0 ? (
        displayedTasks.map((item) => (
          <div
            className={`view_data ${item.completed ? "completed" : ""}`}
            key={item.id}
          >
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => handlePending(item.id, item.completed)}
            />
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <p>{item.created_at.split("T")[0]}</p>
            <MdDelete onClick={() => handleDelete(item.id)} />
            <FaEdit
              onClick={() => {
                setUpdateId(item.id);
                setUpdateTitle(item.title);
                setUpdateDescription(item.description);
              }}
            />
          </div>
        ))
      ) : (
        <p>No Tasks Available</p>
      )}
      {add && (
        <form onSubmit={handleCreate} className="add-task">
          <IoCloseSharp className="close-icon" onClick={()=>setAdd(false)}/>
          <label for="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            onChange={(e) => {
              setTitle(e.target.value);
            }}
          ></input>
          <label for="description">Description</label>
          <input
            type="text"
            id="description"
            name="description"
            onChange={(e) => {
              setDescription(e.target.value);
            }}
          ></input>
          <button type="submit">Add Task</button>
        </form>
      )}
      {updateId && (
        <form onSubmit={handleUpdate} className="update-task">
          <IoCloseSharp className="close-icon" onClick={()=>setUpdateId(false)}/>
          <label for="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={updateTitle}
            onChange={(e) => {
              setUpdateTitle(e.target.value);
            }}
          ></input>
          <label for="description">Description</label>
          <input
            type="text"
            id="description"
            name="description"
            value={updateDescription}
            onChange={(e) => {
              setUpdateDescription(e.target.value);
            }}
          ></input>
          <button type="submit">Update Task</button>
        </form>
      )}
    </div>
  );
};

export default Content;
