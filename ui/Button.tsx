"use client";

import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  loading?: boolean;
}

export default function Button({
  className = "",
  children,
  loading = false,
  ...props
}: ButtonProps) {
  return (
    <button
      className={className}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}