import React, { useEffect, useState } from "react";
import Footer from "../../components/Footer";
import { Container, Row, Col, Table, Button, Card, Modal, Form } from "react-bootstrap";
import api from "../../api/axios";
import UserNav from "../../components/UserNav";

function UserHome() {
  const [users, setUsers] = useState([]);
  const [show, setShow] = useState(false);

  const [editData, setEditData] = useState({
    id: "",
    Mobile: "",
    Email: "",
    Address: ""
  });

  // 🔥 Load user data
  useEffect(() => {
    api.get("/api/user/UserHome")
      .then((res) => {
        if (res.data.status === "success") {
          setUsers(res.data.data);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  // 🔧 Open modal
  const handleEdit = (user) => {
    setEditData({
      id: user.id,
      Mobile: user.Mobile,
      Email: user.Email,
      Address: user.Address
    });
    setShow(true);
  };

  // 🔄 Input change
  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  // ✅ Update user
  const handleUpdate = async () => {
    try {
      const res = await api.put("/api/user/update-profile", editData);

      if (res.data.status === "success") {
        setUsers(users.map(u => u.id === editData.id ? { ...u, ...editData } : u));
        alert("Profile updated successfully");
        setShow(false);
      }
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  return (
    <>
      <UserNav />

      {/* HEADER */}
      <div
        className="d-flex align-items-center justify-content-center"
        style={{ height: "250px", backgroundColor: "#1d2671" }}
      >
        <h1 className="fw-bold text-light">User Home</h1>
      </div>

      {/* USER TABLE */}
      <Container className="my-5">
        <Row className="justify-content-center">
          <Col lg={12}>
            <Card className="shadow-lg border-0 rounded-4">
              <Card.Body>
                <h3 className="text-center fw-bold mb-4">
                  User Personal Details
                </h3>

                <Table striped bordered hover responsive className="text-center align-middle">
                  <thead className="table-dark">
                    <tr>
                      <th>Name</th>
                      <th>Gender</th>
                      <th>Mobile</th>
                      <th>Email</th>
                      <th>Address</th>
                      <th>Username</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {users.length > 0 ? (
                      users.map((item) => (
                        <tr key={item.id}>
                          <td>{item.Name}</td>
                          <td>{item.Gender}</td>
                          <td>{item.Mobile}</td>
                          <td>{item.Email}</td>
                          <td>{item.Address}</td>
                          <td>{item.Username}</td>
                          <td>
                            <Button
                              size="sm"
                              variant="primary"
                              className="rounded-pill px-3"
                              onClick={() => handleEdit(item)}
                            >
                              Edit
                            </Button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7">No data found</td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* EDIT MODAL */}
      <Modal show={show} onHide={() => setShow(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Profile</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Mobile</Form.Label>
              <Form.Control
                type="text"
                name="Mobile"
                value={editData.Mobile}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="Email"
                value={editData.Email}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="Address"
                value={editData.Address}
                onChange={handleChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleUpdate}>
            Update
          </Button>
        </Modal.Footer>
      </Modal>

      <Footer />
    </>
  );
}

export default UserHome;
