import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import {
  EMAIL_REGEX,
  PASSWORD_REGEX,
  // PHONE_REGEX,
  USERNAME_REGEX,
} from "../utils/constent";
import api from "../api/axios";
import { ClipLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";

const Signin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!EMAIL_REGEX.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (!PASSWORD_REGEX.test(formData.password)) {
      newErrors.password = "Password must be at least 8 characters long";
    }

    setError(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    // console.log(e.target);
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validate();
  };

  const handleSignIn = async () => {
    if (!validate()) return;

    try {
      setLoading(true);
      //   console.log(formData);
      const res = await api.post("/api/auth/signin", formData, {
        withCredentials: true,
      });
      //   console.log(res.data);
      navigate("/");

      setFormData({
        email: "",
        password: "",
      });
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
      setError("");
    }
  };

  return (
    <div className="flex items-center justify-center w-full h-screen bg-orange-50">
      <div className=" rounded-xl shadow-lg w-full max-w-md p-8 border-[1px] bg-white border-amber-200">
        <h1 className="font-extrabold text-2xl mb-8 text-center">
          <strong>SignIn</strong>
        </h1>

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
          {error.email && <p className="text-red-500 text-sm">{error.email}</p>}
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
            {error.password && (
              <p className="text-red-500 text-sm">{error.password}</p>
            )}
          </div>
        </div>
        <button
          className={`w-full font-semibold py-2 rounded-lg transition duration-200 cursor-pointer ${
            loading
              ? "opacity-50 cursor-not-allowed"
              : "bg-[#ff4d2d] text-white hover:bg-[#e64323]"
          }`}
          onClick={handleSignIn}
        >
          {loading ? <ClipLoader size={20} color={"#ffffff"} /> : "Sign In"}
        </button>
        <p>
          Don't have an account?
          <span onClick={() => navigate("/signup")}>Sign Up</span>
        </p>
      </div>
    </div>
  );
};

export default Signin;
