import React from "react";

function SideBar() {
  return (
    <div className="w-80 h-screen bg-gray-800 text-white p-4">
      <h2 className="text-xl font-bold mb-4">Create New Task </h2>
      <ul>
        <li className=" hover:bg-gray-700 p-2 rounded cursor-pointer">
          <input
            type="text"
            placeholder="Task name"
            className="bg-gray-700 text-white w-full p-2 rounded"
          />
        </li>
        <li className="mb-2 hover:bg-gray-700 p-2 rounded cursor-pointer ">
          <input
            type="text"
            placeholder="Disciption"
            className="bg-gray-700 text-white w-full p-2 rounded h-20"
          />
        </li>
        <li className=" hover:bg-gray-700 p-2 rounded cursor-pointer">
          <label htmlFor="Priority">Priority:</label>
          <select
            id="Priority"
            className="bg-gray-700 text-white  p-2 rounded ml-1"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ml-2">
            Add task
          </button>
        </li>
      </ul>
      <ul className="border-t-2 border-gray-600  ">
        <li className="mb-2 hover:bg-gray-700 p-2 rounded cursor-pointer">
          All Task
        </li>
        <li className=" hover:bg-gray-700 p-2 rounded cursor-pointer">
          <i className="fa-regular fa-circle-check"></i> Completed{" "}
        </li>
        <li className="mb-2 hover:bg-gray-700 p-2 rounded cursor-pointer">
          <i className="fa-regular fa-circle-check"></i> Pending
        </li>
        <li className=" hover:bg-gray-700 p-2 rounded cursor-pointer">
          <label htmlFor="Priority">Priority:</label>
          <select
            id="Priority"
            className="bg-gray-700 text-white w-full p-2 rounded"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </li>
      </ul>
    </div>
  );
}

export default SideBar;
