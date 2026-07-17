import React from "react";
import Button from "./shared/Button";
import { useContext } from "react";
import Context from "./Context";

const Home = () => {
  const { session, setSession } = useContext(Context);
  const handleClick = () => {
    console.log("ram is here");
  };
  return (
    <div className="p-2">
      <div>
        <h1>shared components {session} </h1>
        <Button type="primary" onclick={handleClick}>
          Register
        </Button>
        <Button type="danger" onclick={() => setSession("demo@gmail.com")}>
          Delete
        </Button>
      </div>
    </div>
  );
};

export default Home;
