import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About";
import AddConcert from "./pages/AddConcert";
import EditConcert from "./pages/EditConcert";

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/about" element={<About />} />
          <Route path="/add-concert" element={<AddConcert />} />
          <Route path="/edit-concert/:id" element={<EditConcert />} />
          <Route path="/edit-concert/:id" element={<EditConcert />} />
        </Routes>
      </main>
    </>
  );
}

export default App;