import React from "react";

export default function Toast({ message, type = "success", show, onClose }) {
  if (!show) return null;

  // Background based on type
  const bgColor =
    type === "success"
      ? "bg-gradient-to-r from-green-400 via-green-500 to-green-600"
      : type === "error"
      ? "bg-gradient-to-r from-red-400 via-red-500 to-red-600"
      : "bg-gradient-to-r from-purple-400 via-pink-500 to-red-500";

  const emoji = type === "success" ? "✅" : type === "error" ? "❌" : "💬";

  return (
    <div
      className={`fixed bottom-6 right-6 text-white px-6 py-3 rounded-xl shadow-lg animate-slide-in animate-fade-out ${bgColor} z-50`}
    >
      <div className="flex justify-between items-center">
        <span className="mr-2">{emoji} {message}</span>
        <button
          onClick={onClose}
          className="ml-4 font-bold hover:text-gray-200 transition"
        >
          ✖
        </button>
      </div>
    </div>
  );
}