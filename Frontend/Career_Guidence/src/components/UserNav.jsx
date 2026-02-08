import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function UserNav() {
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
            <Nav.Link  as={Link} to="/UserHome" className="fw-semibold px-3">
             User Home
            </Nav.Link>
             <Nav.Link  as={Link} to="/ResumeUpload" className="fw-semibold px-3">
             Upload Resume
            </Nav.Link>
            <Nav.Link  as={Link} to="/ResultJob" className="fw-semibold px-3">
             Result Job
            </Nav.Link>
              <Nav.Link  as={Link} to="/Predict" className="fw-semibold px-3">
             Career Predict
            </Nav.Link>
             <Nav.Link  as={Link} to="/Chatbot" className="fw-semibold px-3">
             Chat Bot
            </Nav.Link>
            
            <Nav.Link as={Link} to="/" className="fw-semibold px-3">
              Logout
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
