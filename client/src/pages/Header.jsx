import React from "react";
import { Navbar, Container, Nav, Dropdown, Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { PersonCircle, BoxArrowRight } from "react-bootstrap-icons";

const Header = () => {
  const navigate = useNavigate();
  const email = localStorage.getItem("email");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    navigate("/login");
  };

  return (
    <Navbar
      // bg="white"
      expand="lg"
      className="shadow-lg tertiary px-2 headerNav"
      style={{
       
      }}
    >
      <Container fluid>
        {/* <Navbar.Brand className="fw-bold text-white">
          Dashboard
        </Navbar.Brand> */}

        <Nav className="ms-auto align-items-center">

          {/* Email Display */}
          <span className="me-3 text-muted fw-semibold">
            {email}
          </span>

          {/* Profile Dropdown */}
          <Dropdown align="end">
            <Dropdown.Toggle
              variant="transparent"
              className="border-0 text-white d-flex align-items-center"
            >
              <Image
                src="https://i.pravatar.cc/40"
                roundedCircle
                width="35"
                height="35"
                className="me-2"
              />
            </Dropdown.Toggle>
            

            <Dropdown.Menu>
              <Dropdown.Item>
                <PersonCircle className="me-2" />
                Profile
              </Dropdown.Item>

              <Dropdown.Divider />

              <Dropdown.Item
                className="text-danger"
                onClick={handleLogout}
              >
                <BoxArrowRight className="me-2" />
                Logout
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

        </Nav>
      </Container>
    </Navbar>
  );
};

export default Header;