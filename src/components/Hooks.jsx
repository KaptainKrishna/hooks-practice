import React, { useRef } from "react";

const Hooks = () => {
  const videoRef = useRef(null);
  const test = () => {
    const player = videoRef.current;
    player.src=""
  };
  return (
    <div>
      <h1>Hooks practice</h1>
      <video ref={videoRef} controls width={500}></video>
      <button onClick={test}>Test</button>
    </div>
  );
};

export default Hooks;
