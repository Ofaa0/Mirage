import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./components/About";
import Hero from "./components/Hero";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Hero />}></Route>
        </Routes>
      </BrowserRouter>
      <About />
    </>
  );
}

export default App;
