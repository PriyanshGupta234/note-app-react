import { useState, useEffect } from "react";

import Card from "./components/Card";
import Form from "./components/Form";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(task));
  }, [task]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];

    if (editIndex !== null) {
      copyTask[editIndex] = { title, details };
      setEditIndex(null);
    } else {
      copyTask.push({ title, details });
    }

    setTask(copyTask);
    setTitle("");
    setDetails("");
  };

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);

    if (editIndex === idx) {
      setEditIndex(null);
      setTitle("");
      setDetails("");
    }
  };

  const updateNote = (idx) => {
    setTitle(task[idx].title);
    setDetails(task[idx].details);

    setEditIndex(idx);
  };

  return (
    <div className="h-screen lg:p-10 p-6 lg:flex gap-6 w-full">
      <Form
        title={title}
        setTitle={setTitle}
        details={details}
        setDetails={setDetails}
        submitHandler={submitHandler}
        editIndex={editIndex}
      />
      <div className="lg:border-l-2 ps-6 text-white p-4 lg:w-1/2 w-full ">
        <h1 className="font-medium text-xl text-white mb-4">Recent Notes</h1>
        {task.length === 0 ? (
          <h2 className="text-lg text-gray-500">No task yet</h2>
        ) : (
          <Card task={task} deleteNote={deleteNote} updateNote={updateNote} />
        )}
      </div>
    </div>
  );
};

export default App;
