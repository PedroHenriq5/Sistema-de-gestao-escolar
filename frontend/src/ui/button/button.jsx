"use client";

export default function Button({children, onClick, type = "button", className = "", ...props}) {
  return (
    <button type={type} className={className} onClick={onClick} {...props}>
      {children}
    </button>
  );
}