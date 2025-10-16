import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { Link } from "react-router";
import { auth } from "../firebase.init";
import { toast, ToastContainer } from "react-toastify";

const Register = () => {
  const [show, setShow] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;
    console.log(email, password);

    if (password.length < 6) {
      toast.error("Password should be 6 characters or more");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        const user = result.user;
        console.log(user);
        toast.success("User Created Successfully");
      })
      .catch((error) => {
        console.log(error);
        // console.log(error.code);
        if (error.code == "auth/email-already-in-use") {
          toast.error("User Already Exits In Database");
        }
      });
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Register now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body relative">
            <form onSubmit={handleSubmit}>
              <fieldset className="fieldset">
                {/* email */}
                <label className="label">Email</label>
                <input
                  type="email"
                  className="input"
                  placeholder="Email"
                  name="email"
                />
                {/* password */}
                <label className="label">Password</label>
                <input
                  type={show ? "text" : "password"}
                  className="input"
                  placeholder="Password"
                  name="password"
                />

                <span
                  onClick={() => setShow(!show)}
                  className="absolute right-[40px] top-[129px] bg-amber-400 p-1 rounded-full cursor-pointer"
                >
                  {show ? "Hide" : "Show"}
                </span>
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button className="btn btn-neutral mt-4">Register</button>
              </fieldset>
            </form>
            <p>
              Already Have An Account? Please{" "}
              <Link className="text-blue-400" to="/login">
                Log In
              </Link>
            </p>
          </div>
        </div>
      </div>
      <ToastContainer></ToastContainer>
    </div>
  );
};

export default Register;
