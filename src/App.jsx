import { useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import Home from "./components/Home";
import Service from "./components/Service";
import About from "./components/About";
import Contact from "./components/Contact";
import Counter from "./components/Counter";
import Properties from "./components/Properties";
import Colorchanger from "./components/Colorchanger";
import { Routes, Route } from "react-router";
function App() {
  let firstName = "React";
  let heading = "Javascript";
  return (
    <>
      <Header name=""></Header>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/service" element={<Service />} />
        <Route
          path="/about"
          element={<About name={firstName} title={heading} />}
        />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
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
// props: props are used to data from parent to child.
