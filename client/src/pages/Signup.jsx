import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    // console.log(e.target);
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignUp = () => {
    console.log("Form Data Submitted:", formData);
  };

  return (
    <div className="flex items-center justify-center w-full h-screen bg-orange-50">
      <div className=" rounded-xl shadow-lg w-full max-w-md p-8 border-[1px] bg-white border-amber-200">
        <h1 className="font-extrabold text-2xl mb-8 text-center">
          <strong>SignUp</strong>
        </h1>

        {/* Name */}
        <div className="mb-3">
          <label
            htmlFor="name"
            className="block font-medium mb-1 text-gray-700"
          >
            Name
          </label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            type="text"
            className="w-full rounded-lg border-amber-600 border py-2 px-3 focus: outline-orange-600 focus:ring-1 focus:ring-orange-600"
            placeholder="Enter your name"
          />
        </div>

        {/* Username */}
        <div className="mb-3">
          <label
            htmlFor="name"
            className="block font-medium mb-1 text-gray-700"
          >
            username
          </label>
          <input
            name="username"
            value={formData.username}
            onChange={handleChange}
            type="text"
            className="w-full rounded-lg border-amber-600 border py-2 px-3 focus: outline-orange-600 focus:ring-1 focus:ring-orange-600"
            placeholder="Enter your username"
          />
        </div>

        {/* email */}
        <div className="mb-3">
          <label
            htmlFor="name"
            className="block font-medium mb-1 text-gray-700"
          >
            email
          </label>
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            type="text"
            className="w-full rounded-lg border-amber-600 border py-2 px-3 focus: outline-orange-600 focus:ring-1 focus:ring-orange-600"
            placeholder="Enter your email"
          />
        </div>

        {/* phone */}
        <div className="mb-3">
          <label
            htmlFor="name"
            className="block font-medium mb-1 text-gray-700"
          >
            Phone Number
          </label>
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            type="text"
            className="w-full rounded-lg border-amber-600 border py-2 px-3 focus: outline-orange-600 focus:ring-1 focus:ring-orange-600"
            placeholder="Enter your phone number"
          />
        </div>

        {/* password */}
        <div className="mb-3">
          <label
            htmlFor="name"
            className="block font-medium mb-1 text-gray-700"
          >
            password
          </label>
          <div className="relative">
            <input
              name="password"
              value={formData.password}
              onChange={handleChange}
              type={showPassword ? "text" : "password"}
              className="w-full rounded-lg border-amber-600 border py-2 px-3 focus: outline-orange-600 focus:ring-1 focus:ring-orange-600"
              placeholder="Enter Your Password"
            />
            <button
              className="absolute right-3 top-3.5 text-gray-500 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEye /> : <FaEyeSlash />}
            </button>
          </div>
        </div>
        <button
          className={`w-full font-semibold py-2 rounded-lg transition duration-200 cursor-pointer bg-[#ff4d2d] text-white hover:bg-[#e64323]`}
          onClick={handleSignUp}
        >
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default Signup;
