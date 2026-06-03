import React from "react";
import { PenLine, Trash } from "lucide-react";

const Card = ({ task, deleteNote, updateNote }) => {
  return (
    <div className="flex flex-wrap gap-4 lg:h-[80vh] overflow-auto scrollbar-none justify-center">
      {task.map(function (elem, idx) {
        return (
          <div key={idx}>
            <div className="w-45 min-h-50 rounded-2xl bg-white text-black p-4 self-start flex justify-between gap-3 flex-col">
              <div>
                <h3 className="font-medium text-xl mb-2 text-gray-950">
                  {elem.title}
                </h3>
                <p className="text-gray-600 leading-tight text-sm">
                  {elem.details}
                </p>
              </div>
              <div className="flex justify-between">
                <button
                  onClick={() => {
                    deleteNote(idx);
                  }}
                  className="px-4 py-2 rounded text-white bg-red-500 text-sm cursor-pointer active:scale-95  hover:scale-105"
                >
                  <Trash size={20} color="#d4cece" strokeWidth={1.25} />
                </button>
                <button
                  onClick={() => {
                    updateNote(idx);
                  }}
                  className="px-4 py-2 rounded text-white bg-blue-500 text-sm cursor-pointer active:scale-95 hover:scale-105"
                >
                  <PenLine size={20} color="#e7dfdf" strokeWidth={1.25} />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Card;
