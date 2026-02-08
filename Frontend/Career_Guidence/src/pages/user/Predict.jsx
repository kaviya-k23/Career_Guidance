import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import api from "../../api/axios";
import UserNav from "../../components/UserNav";
import Footer from "../../components/Footer";

function Predict() {

  const [form, setForm] = useState({
    Age: "",
    Education: "",
    Skills: "",
    Interests: "",
  });

  const [prediction, setPrediction] = useState("");

  // input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/api/user/predict", form);
      setPrediction(res.data.prediction);
    } catch (err) {
      alert("Prediction Error");
    }
  };

  // 🔄 FULL PAGE REFRESH
  const handleRefresh = () => {
    window.location.reload();   // 👈 FULL browser refresh
  };

  return (
    <>
      <UserNav />

      {/* Header */}
      <div
        className="d-flex align-items-center justify-content-center"
        style={{ height: "250px", backgroundColor: "#1d2671" }}
      >
        <h1 className="fw-bold text-light">Career Prediction</h1>
      </div>

      {/* Form */}
      <Container className="mt-4 mb-5">
        <Row className="justify-content-center">
          <Col lg={8}>
            <Card className="shadow-lg border-0 rounded-4">
              <Card.Body className="p-4">

                <h3 className="text-center fw-bold mb-4">
                  AI Career Recommendation
                </h3>

                <Form onSubmit={handleSubmit}>
                  <Row>
                    {/* Age */}
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Age</Form.Label>
                        <Form.Control
                          type="number"
                          name="Age"
                          value={form.Age}
                          placeholder="Enter Age"
                          onChange={handleChange}
                          required
                        />
                      </Form.Group>
                    </Col>

                    {/* Education */}
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Education</Form.Label>
                        <Form.Select
                          name="Education"
                          value={form.Education}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select Education</option>
                          <option value="Bachelor">Bachelor's</option>
                          <option value="Master">Master's</option>
                          <option value="PhD">PhD</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>

                  {/* Skills */}
                  <Form.Group className="mb-3">
                    <Form.Label>Skills</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={2}
                      name="Skills"
                      value={form.Skills}
                      placeholder="Python, Machine Learning, SQL"
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  {/* Interests */}
                  <Form.Group className="mb-3">
                    <Form.Label>Interests</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={2}
                      name="Interests"
                      value={form.Interests}
                      placeholder="Data Science, AI, Web Development"
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  {/* Buttons */}
                  <div className="text-center mt-4">
                    <Button type="submit" size="lg" className="me-3">
                      Predict Career
                    </Button>

                    {/* 🔄 PAGE REFRESH BUTTON */}
                    <Button
                      type="button"
                      size="lg"
                      variant="secondary"
                      onClick={handleRefresh}
                    >
                      Refresh Page
                    </Button>
                  </div>
                </Form>

                {prediction && (
                  <div className="alert alert-success text-center mt-4">
                    Recommended Career :
                    <strong className="ms-2">{prediction}</strong>
                  </div>
                )}

              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <Footer />
    </>
  );
}

export default Predict;
