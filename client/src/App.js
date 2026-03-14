import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Sidebar from "./pages/Sidebar";
import Header from "./pages/Header";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UserTable from "./pages/UserTable";
import UserForm from "./pages/UserForm";

// ✅ Protected Route
const Protected = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
};

// ✅ Proper Layout
const Layout = ({ children }) => {
  return (
    <div>
      {/* ✅ Header FULL WIDTH */}
      <Header />

      {/* ✅ Sidebar + Main Content */}
      <div className="d-flex">
        <Sidebar />

        <main
          style={{
            marginLeft: "240px",   // Sidebar width
            padding: "20px",
            width: "100%",
            minHeight: "100vh",
            background: "#f8f9fa",
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public */}
        <Route path="/login" element={<Login />} />

        {/* Protected */}
        <Route
          path="/"
          element={
            <Protected>
              <Layout>
                <Dashboard />
              </Layout>
            </Protected>
          }
        />

        <Route
          path="/usertable"
          element={
            <Protected>
              <Layout>
                <UserTable />
              </Layout>
            </Protected>
          }
        />

        <Route
          path="/userform"
          element={
            <Protected>
              <Layout>
                <UserForm />
              </Layout>
            </Protected>
          }
        />

        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;