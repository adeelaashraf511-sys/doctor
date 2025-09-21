"use client";
import React from "react";

const Contact: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-md">
      <h1 className="text-3xl font-bold text-green-600 mb-6 text-center">Contact Us</h1>
      <form className="flex flex-col gap-5">
        <input
          type="text"
          placeholder="Your Name"
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Your Message"
          rows={5}
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>
        <button className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
