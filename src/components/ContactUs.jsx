import React, { useRef } from "react";

const ContactUs = ({ user }) => {
  const buttonRef = useRef(null);

  const handleRef = () => {
    const button = buttonRef.current;
    button.style.color = "purple";
  };
  return (
    <div className="p-5">
      {/* sending data from parents to children */}
      <h1> ContactUs {user} </h1>
      <button
        onClick={handleRef}
        ref={buttonRef}
        className="bg-blue-500 rounded px-4 py-2 text-white"
      >
        Test
      </button>
    </div>
  );
};

export default ContactUs;
