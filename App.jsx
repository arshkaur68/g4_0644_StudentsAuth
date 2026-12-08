import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { AuthSessionInitializer } from "./session";
import { SignIn } from "./SignIn";
import { SignUp } from "./SignUp";
import StudentApp from "./StudentApp";
import { Protected } from "./Protected";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <AuthSessionInitializer />

      <Routes>
        <Route path="/" element={<SignIn />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        <Route element={<Protected />}>
          <Route path="/students" element={<StudentApp />} />
        </Route>
      </Routes>

      <ToastContainer />
    </BrowserRouter>
  );
}

export default App;