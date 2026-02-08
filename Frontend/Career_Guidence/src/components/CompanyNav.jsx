import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function CompanyNav() {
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
            <Nav.Link as={Link} to="/CompanyHome"  className="fw-semibold px-3">
             Company Home
            </Nav.Link>
             <Nav.Link as={Link} to="/Addjob"  className="fw-semibold px-3">
             Add Job
            </Nav.Link>
               <Nav.Link as={Link} to="/Viewjob"  className="fw-semibold px-3">
             View Job
            </Nav.Link>
             
            <Nav.Link as={Link} to="/"  className="fw-semibold px-3">
              Logout
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
