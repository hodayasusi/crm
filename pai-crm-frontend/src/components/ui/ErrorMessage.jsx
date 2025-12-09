import React from "react";

export default function ErrorMessage({ error }) {
  if (!error) return null;

  return (
    <p className="text-red-600 text-sm font-medium pt-1 text-center">
      {error}
    </p>
  );
}
