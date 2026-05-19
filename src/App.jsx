import { BrowserRouter, Routes, Route } from "react-router-dom"
import GuestsLayout from "./layouts/GuestsLayout"
import HomePage from "./pages/HomePage"
import AboutPage from "./pages/AboutPage"
import ContactPage from "./pages/ContactPage"

function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route Component={GuestsLayout}>
            <Route path="/" Component={HomePage} />
            <Route path="/about" Component={AboutPage} />
            <Route path="/contact" Component={ContactPage} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )}

export default App
