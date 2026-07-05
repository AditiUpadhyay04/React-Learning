import { useState } from "react";

function Form() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    contact: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const changeHandler = () => {};
  
  const submitForm = () => {};

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-sky-100 to-blue-200">
      <form className="bg-white/40 w-md p-8 rounded-2xl shadow-2xl">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Registration Form
        </h1>

        <label htmlFor="n" className="font-semibold">
          Name:
        </label>
        <input
          type="text"
          placeholder="Enter Your Name"
          name="name"
          id="n"
          value={formData.name}
          onChange={changeHandler}
          className="w-full border-2 p-2 my-1 rounded-lg"
        />

        <label htmlFor="e" className="font-semibold">
          Email:
        </label>
        <input
          type="email"
          placeholder="Enter Your Email"
          name="email"
          id="e"
          value={formData.email}
          onChange={changeHandler}
          className="w-full border-2 p-2 my-1 rounded-lg"
        />

        <label htmlFor="a" className="font-semibold">
          Address:
        </label>
        <textarea
          name="address"
          id="a"
          placeholder="Enter Your Address"
          value={formData.address}
          onChange={changeHandler}
          className="w-full border-2 p-2 my-1 rounded-lg"
        ></textarea>

        <label htmlFor="c" className="font-semibold">
          Contact:
        </label>
        <input
          type="tel"
          placeholder="Enter Your Contact Number"
          name="contact"
          id="c"
          value={formData.contact}
          onChange={changeHandler}
          className="w-full border-2 p-2 my-1 rounded-lg"
        />

        <label htmlFor="p" className="font-semibold">
          Password:
        </label>
        <input
          type="password"
          placeholder="Enter Your Password"
          value={formData.password}
          onChange={changeHandler}
          className="w-full border-2 p-2 my-1 rounded-lg"
        />

        <button className="w-full bg-blue-600 text-white text-lg font-semibold py-2 my-4 rounded-lg cursor-pointer hover:bg-blue-600">
          Submit
        </button>
      </form>
    </div>
  );
}
export default Form;
