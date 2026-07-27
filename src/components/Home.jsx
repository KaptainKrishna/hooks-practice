import React from "react";
import Button from "./shared/Button";
import { useContext } from "react";
import Context from "./Context";
import Card from "./Card";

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
      <div className="flex gap-8">
        <Card
          img="/images/food01.png"
          name="product 1"
          dis="lorem hai jklasjdjfhasfjdk "
        />
        <Card
          img="/images/food02.png"
          name="product 1"
          dis="lorem hai jklasjdjfhasfjdk "
        />
      </div>
    </div>
  );
};

export default Home;
