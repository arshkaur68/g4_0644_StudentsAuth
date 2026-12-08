import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";
import { AuthSessionInitializer } from "./session";
import StudentApp from "./StudentApp";
import { SignIn } from "./SignIn";
import { SignUp } from "./SignUp";

// import { AddForm } from "./AddForm";
// import { UpdateForm } from "./UpdateForm";

const Home = lazy(() => import("./Home"));

const Students = lazy(() => import("./Students"));

import { Protected } from "./Protected";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      {/* initialize session */}
      <AuthSessionInitializer />
      <ToastContainer 
      position="top-left"
      theme="colored"
      hideProgressBar={true}
      autoClose={2500} 
      />
      <Suspense fallback={<p>Loading...</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route element={<Protected />}>
           <Route path="/students" element={<StudentApp />} />
            {/* <Route path="/add" element={<AddForm />} />
            <Route path="/update/:id" element={<UpdateForm />} /> */}
          </Route>
          <Route path="/logout" element={<Home />} />
        </Routes>
      </Suspense>
    </Router>
  </StrictMode>,
);