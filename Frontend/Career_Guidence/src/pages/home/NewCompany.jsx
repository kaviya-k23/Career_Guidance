import React ,{ useState } from "react";
import {Container,Row,Col,Breadcrumb,Card,Form,Button,} from "react-bootstrap";
import Footer from "../../components/Footer";
import { useNavigate } from "react-router-dom"
import api from "../../api/axios"
import HomeNav from "../../components/HomeNav";



function NewCompany() {
    const [register, setRegister] = useState({
    Name: "",
    reg:"",
    Email: "",
    Mobile: "",
    Address: "",
    Username: "",
    Password: "",
    
  })
    const handleReset = () => {
    setRegister({
      Name: "",
      reg:"",
      Email: "",
      Mobile: "",
      Address: "",
      Username: "",
      Password: ""
    });
  };

  const navigate = useNavigate()

  const handleChange = (e) => {
    setRegister({
      ...register,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await api.post("/api/home/NewCompany", register)

      if (res.data.status === "success") {
        alert("Register Successfully")
        navigate("/CompanyLogin")
      } else {
        alert("Already Company Register")
      }

    } catch (error) {
      console.error(error)
      alert("Backend Error")
    }
  }
  return (
    <>
      {/* Navbar */}
      <HomeNav/>

      {/* Header Image + Breadcrumb */}
            <div
  className="position-relative d-flex align-items-center justify-content-center"
  style={{
    height: "250px",
    backgroundColor: "#1d2671" // unakku pidicha color change panniko
  }}
>

        <div className="position-absolute top-50 start-50 translate-middle text-light text-center">
          <h1 className="fw-bold">New Company </h1>
         
        </div>
      </div>

      {/* Registration Form */}
      <Container className="my-5">
        <Row className="justify-content-center">
          <Col md={8} lg={7}>
            <Card className="shadow-lg border-0 rounded-4">
              <Card.Body className="p-4">
                <h3 className="text-center fw-bold mb-4">
                 New Company Register
                </h3>

                <Form onSubmit={handleSubmit}>
                  {/* Name */}
                  <Form.Group className="mb-3">
                    <Form.Label>Company Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="Name"
                      value={register.Name}
                      onChange={handleChange}
                      placeholder="Enter Company Name"
                      required
                    />
                  </Form.Group>
                      {/* regno */}
                  <Form.Group className="mb-3">
                    <Form.Label>Company Register No.</Form.Label>
                    <Form.Control
                      type="text"
                      name="reg"
                      value={register.reg}
                      onChange={handleChange}
                      placeholder="Enter Company Register No."
                      required
                    />
                  </Form.Group>

                 
                  {/* Mobile */}
                  <Form.Group className="mb-3">
                    <Form.Label>Mobile Number</Form.Label>
                    <Form.Control
                      type="text"
                      name="Mobile"
                      value={register.Mobile}
                      onChange={handleChange}
                      placeholder="Enter mobile number"
                      maxLength={10}
                        required
                    />
                  </Form.Group>

                  {/* Email */}
                  <Form.Group className="mb-3">
                    <Form.Label>Email Address</Form.Label>
                    <Form.Control
                      type="email"
                      name="Email"
                      value={register.Email}
                      onChange={handleChange}
                      placeholder="Enter email"
                        required
                    />
                  </Form.Group>

                  {/* Address */}
                  <Form.Group className="mb-3">
                    <Form.Label>Address</Form.Label>
                    <Form.Control
                      as="textarea"
                      name="Address"
                      value={register.Address}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Enter address"
                        required
                    />
                  </Form.Group>

                  {/* Username */}
                  <Form.Group className="mb-3">
                    <Form.Label>Username</Form.Label>
                    <Form.Control
                      type="text"
                      name="Username"
                      value={register.Username}
                      onChange={handleChange}
                      placeholder="Enter username"
                        required
                    />
                  </Form.Group>

                  {/* Password */}
                  <Form.Group className="mb-4">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                    name="Password"
                      value={register.Password}
                      onChange={handleChange}
                      type="password"
                      placeholder="Enter password"
                        required
                    />
                  </Form.Group>

                  {/* Buttons */}
                  <div className="d-grid gap-2">
                    <Button variant="dark" size="lg" type="submit">
                      Submit
                    </Button>
                   <Button
  variant="outline-secondary"
  type="button"
  onClick={handleReset}
>
  Reset
</Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default NewCompany;
