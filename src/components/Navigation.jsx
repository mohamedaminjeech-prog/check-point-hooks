import React from "react";
import { Button, Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

const Navigation = () => {
  const isuser = true; // Replace with your actual logic to determine if the user is logged in
const navigate = useNavigate();
  return (
    <Navbar expand="lg" className="navigation-bar container d-flex justify-content-center align-items-center" data-bs-theme="dark">
      <Container fluid className="navigation-container">
        <Navbar.Brand href="#home" className="navigation-brand">
          React Movies
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto navigation-links">
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/Movies">
              Movies
            </Nav.Link>
          </Nav>
           {isuser === true ? 
          <NavDropdown
            title="Account"
            id="basic-nav-dropdown"
            className="nav-dropdown-custom"
          >
         
            <NavDropdown.Item
              as={Link}
              to="/profile"
              className="dropdown-item-custom"
            >
              👤 Profile
            </NavDropdown.Item>
            <NavDropdown.Item
              as={Link}
              to="/settings"
              className="dropdown-item-custom"
            >
              ⚙️ Settings
            </NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item
              className="dropdown-item-custom logout-item"
              onClick={() => (!isuser)}>
              🚪 Logout
            </NavDropdown.Item>
</NavDropdown>
    : <Button className="btn btn-outline-light" variant="outline-light" onClick={() => navigate("/login")}>
        Login
      </Button>}

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
