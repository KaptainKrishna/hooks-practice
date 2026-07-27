import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <div className="flex justify-between px-3 h-10 items-center text-white font-semibold bg-blue-400 ">
      <h1>React</h1>
      <div className="flex gap-10  list-none">
        <Link to={"/"}>Home</Link>
        <Link to={"/form"}>Form</Link>
        <Link to={"/form01"}>Form01</Link>
        <Link to={"/contactus"}>Contact</Link>
        <Link to={"/practice05"}>practice05</Link>
        <Link to={"/layout"}>Layout</Link>
        <Link to={"/crud"}>Crud</Link>
        <Link to={"/crud02"}>Crud02</Link>
        <Link to={"/hooks"}>Hooks</Link>
        <Link to={"/card"}>Card</Link>
        <li>Service</li>
      </div>
    </div>
  );
};

export default Nav;
