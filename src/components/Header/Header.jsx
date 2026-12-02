import React from "react";
import { Link } from "react-router";
function Header() {
  const title = "Coder";
  return (
    <>
      <div className="py-3">
        <h2 className="">Hello {title} some UI changes are there projet.</h2>
        <div className="list-items flex justify-between p-2 bg-green-300">
          <div className="flex items-center">
            <nav>
              <Link to="/home" className="mr-4">
                Home
              </Link>
              <Link to="/service" className="mr-4">
                Service
              </Link>
              <Link to="/about" className="mr-4">
                About
              </Link>
              <Link to="contact" className="mr-4">
                Contact
              </Link>
            </nav>
          </div>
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

// react router: it is used for navigation between pages in react single page application.
