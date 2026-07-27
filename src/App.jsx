import { BrowserRouter, Routes, Route } from "react-router-dom";
import "animate.css";
import "remixicon/fonts/remixicon.css";
import Home from "./components/Home";
import ContactUs from "./components/ContactUs";
import Nav from "./components/Nav";
import Form from "./components/Form";
import Form01 from "./components/Form01";
import Practice05 from "./components/Practice05";
import Layout from "./components/Layout";
import Crud from "./components/Crud";
import Crud02 from "./components/Crud02";
import Hooks from "./components/Hooks";
import Context from "./components/Context";
import { useState } from "react";
import Card from "./components/Card";

const App = () => {
  const [session, setSession] = useState(null);
  return (
    <Context.Provider value={{ session, setSession }}>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/contactus"
            element={<ContactUs user="ram krishna hari" />}
          />
          <Route path="/form" element={<Form />} />
          <Route path="/form01" element={<Form01 />} />
          <Route path="/practice05" element={<Practice05 />} />
          <Route path="/layout" element={<Layout />} />
          <Route path="/crud" element={<Crud />} />
          <Route path="/crud02" element={<Crud02 />} />
          <Route path="/hooks" element={<Hooks />} />
          <Route path="/card" element={<Card />} />
        </Routes>
      </BrowserRouter>
    </Context.Provider>
  );
};

export default App;
