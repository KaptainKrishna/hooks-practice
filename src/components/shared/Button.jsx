// export const PrimaryButton = ({ children = "Button" }) => {
//   return (
//     <button className="px-3 py-2 bg-blue-600 text-white rounded font-semibold">
//       {children}
//     </button>
//   );
// };

// export const SecondaryButton = ({ children = "Button" }) => {
//   return (
//     <button className="px-3 py-2 bg-indigo-600 text-white rounded font-semibold">
//       {children}
//     </button>
//   );
// };

// export const DangerButton = ({ children = "Button", onClick }) => {
//   return (
//     <button
//       onClick={onClick}
//       className="px-3 py-2 bg-red-600 text-white rounded font-semibold"
//     >
//       {children}
//     </button>
//   );
// };

import React from "react";

const ButtonModel = {
  theme: {
    primary: "px-3 py-2 bg-blue-600 text-white rounded font-semibold",
    secondary: "px-3 py-2 bg-indigo-600 text-white rounded font-semibold",
    danger: "px-3 py-2 bg-red-600 text-white rounded font-semibold",
  },
};
const Button = ({ children, type, onclick }) => {
  return (
    <button className={ButtonModel.theme[type]} onClick={onclick}>
      {children}
    </button>
  );
};

export default Button;
