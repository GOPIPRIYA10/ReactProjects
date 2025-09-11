import React, { useState } from "react";

export default function Signup() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  function validate() {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = "Full name is required.";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = "Enter a valid email.";
    if (form.password.length < 6) errs.password = "Password must be at least 6 characters.";
    if (!form.phone.match(/^\+?[0-9\-\s]{7,15}$/)) errs.phone = "Enter a valid phone number.";
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length === 0) {
      setSubmitted(true);
      // Replace this with real signup logic (API call, form post, etc.)
      console.log("Signing up user:", form);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-6 rounded-2xl shadow-md space-y-4"
        aria-labelledby="signup-heading"
      >
        <h2 id="signup-heading" className="text-2xl font-semibold text-gray-800">
          Create an account
        </h2>

        {/* Full name textbox */}
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
            Full name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            className={`block w-full rounded-lg px-3 py-2 border focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
              errors.fullName ? "border-red-400" : "border-gray-200"
            }`}
            aria-invalid={errors.fullName ? "true" : "false"}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            required
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1 text-xs text-red-600">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Email textbox */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className={`block w-full rounded-lg px-3 py-2 border focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
              errors.email ? "border-red-400" : "border-gray-200"
            }`}
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "email-error" : undefined}
            required
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        {/* Password textbox */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="At least 6 characters"
            className={`block w-full rounded-lg px-3 py-2 border focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
              errors.password ? "border-red-400" : "border-gray-200"
            }`}
            aria-invalid={errors.password ? "true" : "false"}
            aria-describedby={errors.password ? "password-error" : undefined}
            required
          />
          {errors.password && (
            <p id="password-error" className="mt-1 text-xs text-red-600">
              {errors.password}
            </p>
          )}
        </div>

        {/* Phone textbox */}
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={`block w-full rounded-lg px-3 py-2 border focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
              errors.phone ? "border-red-400" : "border-gray-200"
            }`}
            aria-invalid={errors.phone ? "true" : "false"}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            required
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1 text-xs text-red-600">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <button
            type="submit"
            className="w-full py-2 px-4 rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-400 focus:outline-none shadow-sm"
          >
            Sign up
          </button>
        </div>

        {submitted && (
          <p className="text-sm text-green-600">Signup completed (mock). Check console for submitted data.</p>
        )}
      </form>
    </div>
  );
}
