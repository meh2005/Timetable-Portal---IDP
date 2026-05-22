import {useState} from "react";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Login from "./pages/Login";
import Main from "./pages/Main";
import Timetable from "./pages/Timetable";
function App() {
  return (   
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/Main" element={<Main />} />
      <Route path="/Timetable" element={<Timetable />} />
    </Routes>
    </BrowserRouter>  )
}
export default App;

