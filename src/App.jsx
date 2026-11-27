import { useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import Counter from "./components/Counter";
import Properties from "./components/Properties";
import Colorchanger from "./components/Colorchanger";
function App() {
  return (
    <div className="">
      <h4 className="bg-green-300"></h4>
      <Header />
      {/* <div className="bg-gray-300 p-2 my-4">
        PROJECT-1 : COUNTER PROJECT
        <Counter />
      </div>
      <div className="bg-gray-300 p-2 my-4">
        PROJECT-2 : PROPS PROJECT
        <Properties userName="javascript" />
      </div>
      <div className="bg-gray-300 p-2 my-4">
        PROJECT-3 : COLOR CHANGER PROJECT
        <Colorchanger />
      </div> */}
    </div>
  );
}

export default App;

// web developement:it is nothing but create a website and web applications that run on web browsers.
// React is a js library to build dynamic and interactive user interfaces.
// Developed at facebook in 2011.
// NOTE: FIRST FILE LOADED IS INDEX.HTML WHEN BROWSER IS LOADED AND AFTER MAIN.JSX IS LOADED.
// REACT IS A LIBRARY.
// VITE IS A BUNDLER.
// jab bhi result setState me hota he tab component re-render hota he.
// used to create single page application.
// currently most widely used JS library for front-end devlopment.
