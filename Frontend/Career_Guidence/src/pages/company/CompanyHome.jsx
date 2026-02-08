import React, { useEffect, useState } from "react";
import Footer from "../../components/Footer";
import { Container, Row, Col, Breadcrumb, Table, Button, Card } from "react-bootstrap";
import api from "../../api/axios";
import CompanyNav from "../../components/CompanyNav";


function CompanyHome() {
  const [users, setUsers] = useState([]);

  // 🔥 Load users from Flask API
  useEffect(() => {
    api
      .get("/api/user/CompanyHome")
      .then((res) => {
        if (res.data.status === "success") {
          setUsers(res.data.data);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  
  

  return (
    <>
      <CompanyNav />

      {/* HEADER */}
            <div
  className="position-relative d-flex align-items-center justify-content-center"
  style={{
    height: "250px",
    backgroundColor: "#1d2671" // unakku pidicha color change panniko
  }}
>
        <div className="position-absolute top-50 start-50 translate-middle text-center ">
          <h1 className="fw-bold text-light">Company Home</h1>
          
        </div>
      </div>

      {/* USER TABLE */}
      <Container className="my-5">
        <Row className="justify-content-center">
          <Col lg={12}>
            <Card className="shadow-lg border-0 rounded-4">
              <Card.Body>
                <h3 className="text-center fw-bold mb-4">
                  Company  Details
                </h3>

                <Table
                  striped
                  bordered
                  hover
                  responsive
                  className="text-center align-middle"
                >
                  <thead className="table-dark">
                    <tr>
                      <th>Name</th>
                      <th>regno</th>
                      <th>Mobile</th>
                      <th>Email</th>
                      <th>Address</th>
                      <th>Username</th>
            
                    </tr>
                  </thead>

                  <tbody>
                    {users.length > 0 ? (
                      users.map((item) => (
                        <tr key={item.id}>
                          <td>{item.Name}</td>
                          <td>{item.reg}</td>
                          <td>{item.Mobile}</td>
                          <td>{item.Email}</td>
                          <td>{item.Address}</td>
                           <td>{item.Username}</td>
                           
                          
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center">
                          No users found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <Footer />
    </>
  );
}

export default CompanyHome;
