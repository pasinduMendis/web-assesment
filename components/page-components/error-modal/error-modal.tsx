"use client";
import React from "react";

type ErrorModalProps = {
  isOpen: boolean;
};

function ErrorModal({ isOpen }: ErrorModalProps) {
  if (!isOpen) return null; // don't render when closed

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-black bg-opacity-50" />

      <div className="relative bg-white rounded-2xl shadow-xl w-fit max-w-[40vw] p-32 z-10">
        <h2 className="text-xl font-bold text-red-600 mb-4">Error</h2>
        <p className="text-gray-700 mb-6">
          Something went wrong. <br />
          Click Try Again to reload the page.
        </p>

        <div className="flex justify-center">
          <button
            className="w-fit mx-auto rounded-lg bg-red-600 text-white py-2 px-4 hover:bg-red-700 transition"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}

export default ErrorModal;
