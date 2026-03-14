import React from "react";
import { Nav, NavDropdown, Button } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Speedometer2,
  Files,
  BoxArrowRight,
  Send,
  BarChart 
} from "react-bootstrap-icons";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); // token delete
    navigate("/login"); // redirect to login
  };

  const linkStyle = (path) =>
    location.pathname === path
      ? "bg-primary text-white rounded shadow-lg tertiary"
      : "text-dark";

  return (
    <div
      className="Nav d-flex flex-column justify-content-between vh-100 p-3 shadow-lg p-3 mb-5"
    >
      {/* Top Section */}
      <div>
        <h4 className="fw-bold mb-4 text-white text-center">Admin</h4>

        <Nav className="flex-column gap-2">

          <Nav.Link
            as={Link}
            to="/"
            className={`d-flex text-white align-items-center px-3 py-2  ${linkStyle("/")}`}
          >
            <Speedometer2 className="me-2 fs-4 text-warning" />
            Dashboard
          </Nav.Link>

          <Nav.Link
            as={Link}
            to="/usertable"
            className={`d-flex text-white align-items-center px-3 py-2 ${linkStyle("/table")}`}
          >
            <Files  className="me-2 fs-4" style={{ color: "#9c27b0" }}/>
            User Details
          </Nav.Link>

          <Nav.Link
            as={Link}
            to="/usertable"
            className={`d-flex text-white align-items-center px-3 py-2 ${linkStyle("/table")}`}
          >
          <Send className="me-2 fs-4" style={{ color: "#e91e63" }} />
            Contact
          </Nav.Link>

          <Nav.Link
            as={Link}
            to="/usertable"
            className={`d-flex text-white align-items-center px-3 py-2 ${linkStyle("/table")}`}
          >
          <BarChart  className="me-2 fs-4" style={{ color: "#009688" }} />
            Charts
          </Nav.Link>

          {/* <NavDropdown
            title={
              <span className="d-flex align-items-center text-white gap-2">
                <Table className="text-white" />
                User Details
              </span>
            }
            className="py-2 custom-dropdown"
          >
            <NavDropdown.Item as={Link} to="/usertable">
              User Table
            </NavDropdown.Item>

            <NavDropdown.Item as={Link} to="/usercreate">
              Create User
            </NavDropdown.Item>

            <NavDropdown.Item as={Link} to="/useredit">
              Edit User
            </NavDropdown.Item>
          </NavDropdown> */}

          <Nav.Link
            onClick={handleLogout}
            className={`d-flex text-white align-items-center px-3 py-2 `}
          >
            <BoxArrowRight className="me-2 fs-4 text-warning" />
            Logout
          </Nav.Link>

        </Nav>
      </div>

      {/* Bottom Logout */}
      {/* <div>
        <Button
          variant="danger"
          className="w-100 d-flex align-items-center justify-content-center"
          onClick={handleLogout}
        >
          <BoxArrowRight className="me-2" />
          Logout
        </Button>
      </div> */}
    </div>
  );
};

export default Sidebar;