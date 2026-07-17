import React from "react";
import Button from "./shared/Button";

const Home = () => {
  const handleClick = () => {
    console.log("ram is here");
  };
  return (
    <div className="p-2">
      <div>
        <h1>shared components</h1>
        <Button type="primary" onclick={handleClick}>
          Register
        </Button>
        <Button type="danger">Delete</Button>
      </div>
    </div>
  );
};

export default Home;
