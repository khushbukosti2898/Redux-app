import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { currentUserSelector, login } from "../redux/slices/userSlice";

import mockUsers from "../utils/mockUsers.json"
import { useNavigate } from "react-router-dom";

export const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const currentUser = useSelector(currentUserSelector);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState(null);

  useEffect(() => {
    if (currentUser) {
      navigate(currentUser.role === "admin" ? "/admin" : "/")
    }
  }, [])

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const { email, password } = form;
    const user = mockUsers.find((u) => u.email === email && u.password === password)
    if (user) {
      dispatch(login(user))
      navigate(user.role === "admin" ? "/admin" : "/")
    } else {
      setError("Invalid email or password")
    }

  };

  const handleChange = (e) => {
    setForm((form) => ({
      ...form,
      [e.target.name]: e.target.value,
    }));
  };

  if (currentUser) {
    return null
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="flex flex-col">
            <label className="mb-1 font-medium">Email</label>
            <input
              className="border rounder px-2 py-1"
              name="email"
              value={form.email}
              onChange={handleChange}
              type="text"
              required
            />
          </div>
          <div className="flex flex-col">
            <label className="mb-1 font-medium">Password</label>
            <input
              className="border rounder px-2 py-1"
              name="password"
              value={form.password}
              onChange={handleChange}
              type="password"
              required
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
          {error && <p className="text-red-500 text-center">{error}</p>}
        </form>
      </div>
    </div>
  );
};
