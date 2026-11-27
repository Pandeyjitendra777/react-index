import React from "react";
function Header() {
  const title = "React JS";
  return (
    <>
      <div className="py-3">
        <h2 className="">Hello {title} is a best library to learn</h2>
        <div className="list-items flex justify-between p-2 bg-green-300">
          <ul className="flex items-center">
            <li className="m-3">
              <a href="#">Home</a>
            </li>
            <li className="m-3">
              <a href="#">Services</a>
            </li>
            <li className="m-3">
              <a href="#">About Us</a>
            </li>
            <li className="m-3">
              <a href="#">Contact Us</a>
            </li>
          </ul>
          <div>
            <button className="rounded-2xl bg-blue-400 text-white p-2 w-16 m-2 cursor-pointer">
              LogIn
            </button>
            <button className="rounded-2xl bg-green-400 text-white p-2 w-20 m-2 cursor-pointer">
              SignUp
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default Header;
// react me curly braces me jo hoga use as a variable treat krege.
// component: it is a reusable piece of UI. it helps us to devide the UI into small independent parts.
// functional component: it is a javascript function that return JSX.
// JSX: it stands for javascriot XML or where we can write html and javascript together.
