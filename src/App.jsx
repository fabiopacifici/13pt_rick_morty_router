import { BrowserRouter, Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import GuestsLayout from "./layouts/GuestsLayout"

function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route Component={GuestsLayout}>
            <Route path="/" Component={HomePage} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )}

export default App
