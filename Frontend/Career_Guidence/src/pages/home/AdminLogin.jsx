import React, { useState } from "react";
import { Container, Row, Col, Breadcrumb, Card, Form, Button } from "react-bootstrap";
import Footer from "../../components/Footer";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import HomeNav from "../../components/HomeNav";

function AdminLogin() {
  const [admin, setadmin] = useState({
    Username: "",
    Password: "",
  });

  const navigate = useNavigate();

  const handleReset = () => {
    setadmin({
      Username: "",
      Password: "",
    });
  };

  const handleChange = (e) => {
    setadmin({
      ...admin,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/api/home/AdminLogin", admin);

      if (res.data.status === "success") {
        alert("Login Successfully");
        navigate("/AdminHome"); // 👈 example route
      } else {
        alert("Username & Password invalid");
      }
    } catch (error) {
      console.error(error);
      alert("Backend Error");
    }
  }; // ✅ handleSubmit CLOSED properly

  return (
    <>
      <HomeNav/>

      <div
  className="position-relative d-flex align-items-center justify-content-center"
  style={{
    height: "250px",
    backgroundColor: "#1d2671" // unakku pidicha color change panniko
  }}
>
        <div className="position-absolute top-50 start-50 translate-middle text-light text-center">
          <h1 className="fw-bold">Admin Login</h1>
        
        </div>
      </div>

      <Container className="my-5">
        <Row className="justify-content-center">
          <Col md={6} lg={5}>
            <Card className="shadow-lg border-0 rounded-4">
              <Card.Body className="p-4">
                <h3 className="text-center fw-bold mb-4">Admin Login</h3>

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Username</Form.Label>
                    <Form.Control
                      type="text"
                      name="Username"
                      value={admin.Username}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="Password"
                      value={admin.Password}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <div className="d-grid gap-2">
                    <Button variant="dark" type="submit">
                      Login
                    </Button>
                    <Button variant="outline-secondary" type="button" onClick={handleReset}>
                      Reset
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <Footer />
    </>
  );
}

export default AdminLogin;
