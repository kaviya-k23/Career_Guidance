import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function HomeNav() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        {/* Logo + Title */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
          <img
            src="/src/assets/rect.png"
            alt="Bike Logo"
            width="40"
            height="40"
            className="d-inline-block align-top"
          />
          <span className="fw-bold fs-5">Career Guidence </span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto text-center">
            <Nav.Link  as={Link} to="/" className="fw-semibold px-3">
              Home
            </Nav.Link>
            <Nav.Link  as={Link} to="/AdminLogin" className="fw-semibold px-3">
              Admin Login
            </Nav.Link> 
             <Nav.Link  as={Link} to="/NewCompany" className="fw-semibold px-3">
              New Company
            </Nav.Link>
              <Nav.Link  as={Link} to="/CompanyLogin" className="fw-semibold px-3">
               Company Login
            </Nav.Link>
            <Nav.Link as={Link} to="/NewUser" className="fw-semibold px-3">
              New User
            </Nav.Link>
              <Nav.Link  as={Link} to="/UserLogin" className="fw-semibold px-3">
              User Login
            </Nav.Link>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
