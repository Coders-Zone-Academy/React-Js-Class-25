import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import About from "./components/About";
import NotFound from "./components/NotFound";
import Users from "./components/Users";
import NavBar from "./components/NavBar";
import Admin from "./components/Admin";
import Detail from "./components/Detail";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <NavBar />
      <Routes>
        <Route index element={<Home words="welcome to home" />} />
        <Route path="home" element={<Home words="welcome to home" />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
        <Route path="users" element={<Users />} />
        <Route path="users" element={<Users />}>
          <Route path="admin" element={<Admin />} />
          <Route path=":id" element={<Detail />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
