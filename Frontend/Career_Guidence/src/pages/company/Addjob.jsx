import React ,{ useState } from "react";
import {Container,Row,Col,Breadcrumb,Card,Form,Button,} from "react-bootstrap";
import Footer from "../../components/Footer";
import { useNavigate } from "react-router-dom"
import api from "../../api/axios"

import CompanyNav from "../../components/CompanyNav";


function Addjob() {
    const [register, setRegister] = useState({
    Companyname: "",
    JobTitle: "",
    Location: "",
    TotalVacancy: "",
    Website: "",
    Description: "",
   
    
  })
    const handleReset = () => {
    setRegister({
      Companyname: "",
      JobTitle: "",
      Location: "",
      TotalVacancy: "",
      Website: "",
      Description: "",
     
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
      const res = await api.post("/api/admin/AddJob", register)

      if (res.data.status === "success") {
        alert("Job Added Successfully")
        navigate("/Viewjob")
      } 

    } catch (error) {
      console.error(error)
      alert("Backend Error")
    }
  }
  return (
    <>
      {/* Navbar */}
      <CompanyNav/>

      {/* Header Image + Breadcrumb */}
           <div
  className="position-relative d-flex align-items-center justify-content-center"
  style={{
    height: "250px",
    backgroundColor: "#1d2671" // unakku pidicha color change panniko
  }}
>

        <div className="position-absolute top-50 start-50 translate-middle text-light text-center">
          <h1 className="fw-bold">Company Home </h1>
         
        </div>
      </div>

      {/* Registration Form */}
      <Container className="my-5">
        <Row className="justify-content-center">
          <Col md={8} lg={7}>
            <Card className="shadow-lg border-0 rounded-4">
              <Card.Body className="p-4">
                <h3 className="text-center fw-bold mb-4">
                Add Job Details
                </h3>

                <Form onSubmit={handleSubmit}>
                  {/* Name */}
                  <Form.Group className="mb-3">
                    <Form.Label>Company Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="Companyname"
                      value={register.Companyname}
                      onChange={handleChange}
                      placeholder="Enter Company Name"
                      required
                    />
                  </Form.Group>

                   {/* Job Title */}
                  <Form.Group className="mb-3">
                    <Form.Label>Job Title</Form.Label>
                    <Form.Control
                      type="text"
                      name="JobTitle"
                      value={register.JobTitle}
                      onChange={handleChange}
                      placeholder="Enter Job Title"
                      required
                    />
                  </Form.Group>

                   {/* Location */}
                  <Form.Group className="mb-3">
                    <Form.Label>Location</Form.Label>
                    <Form.Control
                      type="text"
                      name="Location"
                      value={register.Location}
                      onChange={handleChange}
                      placeholder="Enter Location"
                      required
                    />
                  </Form.Group>

                   {/* TotalVacancy	 */}
                  <Form.Group className="mb-3">
                    <Form.Label>Total Vacancy</Form.Label>
                    <Form.Control
                      type="text"
                      name="TotalVacancy"
                      value={register.TotalVacancy	}
                      onChange={handleChange}
                      placeholder="Enter Total Vacancy"
                      required
                    />
                  </Form.Group>

                   {/* Website	 */}
                  <Form.Group className="mb-3">
                    <Form.Label>Website</Form.Label>
                    <Form.Control
                      type="text"
                      name="Website"
                      value={register.Website	}
                      onChange={handleChange}
                      placeholder="Enter Website Link"
                      required
                    />
                  </Form.Group>


            

                 

                 

                  {/* Description */}
                  <Form.Group className="mb-3">
                    <Form.Label>Description</Form.Label>
                    <Form.Control
                      as="textarea"
                      name="Description"
                      value={register.Description}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Enter Description"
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

export default Addjob;
