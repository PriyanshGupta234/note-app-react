import React from "react";

const Form = ({
  title,
  setTitle,
  details,
  setDetails,
  submitHandler,
  editIndex,
}) => {
  return (
    <form
      onSubmit={(e) => {
        submitHandler(e);
      }}
      className="flex flex-col gap-5 text-white lg:w-1/2"
    >
      <input
        onChange={(e) => {
          setTitle(e.target.value);
        }}
        value={title}
        type="text"
        placeholder="Enter Task"
        className="px-4 py-2 rounded border-2 outline-none bg-black"
      />
      <textarea
        onChange={(e) => {
          setDetails(e.target.value);
        }}
        value={details}
        placeholder="Enter Details"
        className="px-4 py-2 rounded border-2 outline-none bg-black"
      />
      <button className="bg-white text-black px-4 py-2 rounded cursor-pointer active:scale-95 outline-none font-medium text-xl">
        {editIndex !== null ? "Edit Task" : "Add Task"}
      </button>
    </form>
  );
};

export default Form;
