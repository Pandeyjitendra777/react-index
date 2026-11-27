import React, { useState } from "react";
function Colorchanger() {
  const [color, setColor] = useState("Olive");
  return (
    <>
      <div className="">
        <h5>Color Changer Project</h5>
        <div
          className="w-full flex bg-white text-center shadow p-2 border-0 border-gray-100 rounded-2xl"
          style={{ backgroundColor: color }}
        >
          <button
            className="bg-red-600 rounded text-white px-4 py-2 mx-2"
            onClick={() => {
              setColor("red");
            }}
          >
            Red
          </button>
          <button
            className="bg-yellow-600 rounded text-white px-4 py-2 mx-2"
            onClick={() => {
              setColor("yellow");
            }}
          >
            Yellow
          </button>
          <button
            className="bg-green-600 rounded text-white px-4 py-2 mx-2"
            onClick={() => {
              setColor("green");
            }}
          >
            Green
          </button>
          <button
            className="bg-blue-600 rounded text-white px-4 py-2 mx-2"
            onClick={() => {
              setColor("blue");
            }}
          >
            Blue
          </button>
          <button
            className="bg-purple-600 rounded text-white px-4 py-2 mx-2"
            onClick={() => {
              setColor("purple");
            }}
          >
            Purple
          </button>
        </div>
      </div>
    </>
  );
}
export default Colorchanger;
