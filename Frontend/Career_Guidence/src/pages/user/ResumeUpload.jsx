import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import Footer from "../../components/Footer";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import UserNav from "../../components/UserNav";

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleReset = () => {
    setFile(null);
  };

  const handleChange = (e) => {
    setFile(e.target.files[0]);   // ✅ IMPORTANT
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await api.post("/api/user/searchjob", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Resume Uploaded Successfully");
      navigate("/ResultJob");   // frontend result page
    } catch (error) {
      console.error(error);
      alert("Backend Error");
    }
  };

  return (
    <>
      <UserNav />
       {/* HEADER */}
            <div
  className="position-relative d-flex align-items-center justify-content-center"
  style={{
    height: "250px",
    backgroundColor: "#1d2671" // unakku pidicha color change panniko
  }}
>
        <div className="position-absolute top-50 start-50 translate-middle text-center ">
          <h1 className="fw-bold text-light">User Home</h1>
          
        </div>
      </div>


      <Container className="my-5">
        <Row className="justify-content-center">
          <Col md={6}>
            <Card className="shadow-lg">
              <Card.Body>
                <h3 className="text-center mb-4">Upload Resume</h3>

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Upload Resume</Form.Label>
                    <Form.Control
                      type="file"
                      name="file"
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <div className="d-grid gap-2">
                    <Button type="submit" variant="dark">
                      Submit
                    </Button>
                    <Button variant="outline-secondary" onClick={handleReset}>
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

export default ResumeUpload;
