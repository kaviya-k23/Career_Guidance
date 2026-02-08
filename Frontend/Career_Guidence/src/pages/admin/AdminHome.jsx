import React, { useEffect, useState } from "react";
import Footer from "../../components/Footer";
import {
  Container,
  Row,
  Col,
  Table,
  Button,
  Card
} from "react-bootstrap";
import api from "../../api/axios";
import AdminNav from "../../components/AdminNav";

function AdminHome() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  // 🔥 Load users from Flask API
  useEffect(() => {
    api
      .get("/api/admin/adminhome")
      .then((res) => {
        if (res.data.status === "success") {
          setUsers(res.data.data);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  // 🔥 Remove user
  const removeUser = async (id) => {
    if (!window.confirm("Are you sure to remove this user?")) return;

    try {
      await api.delete(`/api/remove-user/${id}`);
      setUsers(users.filter((user) => user.id !== id));
      alert("User removed successfully");
    } catch (err) {
      console.error(err);
      alert("Error removing user");
    }
  };

  // 🔍 Search Filter (table related)
  const filteredUsers = users.filter((user) =>
    user.Name.toLowerCase().includes(search.toLowerCase()) ||
    user.Email.toLowerCase().includes(search.toLowerCase()) ||
    user.Username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <AdminNav />

      {/* HEADER */}
      <div
        className="d-flex align-items-center justify-content-center"
        style={{
          height: "250px",
          backgroundColor: "#1d2671"
        }}
      >
        <h1 className="fw-bold text-light">Admin Home</h1>
      </div>

      {/* USER TABLE */}
      <Container className="my-5">
        <Row className="justify-content-center">
          <Col lg={12}>
            <Card className="shadow-lg border-0 rounded-4">
              <Card.Body>

                {/* TITLE + SEARCH CENTER */}
                <div className="d-flex flex-column align-items-center mb-4">
                  <h3 className="fw-bold mb-3">User Details</h3>

                  <div className="w-50" style={{ minWidth: "280px" }}>
                    <input
                      type="text"
                      className="form-control form-control-lg text-center shadow-sm rounded-pill"
                      placeholder="🔍 Search by Name / Email / Username"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                </div>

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
                      <th>Gender</th>
                      <th>Mobile</th>
                      <th>Email</th>
                      <th>Address</th>
                      <th>Username</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredUsers.length > 0 ? (
                      filteredUsers.map((item) => (
                        <tr key={item.id}>
                          <td>{item.Name}</td>
                          <td>{item.Gender}</td>
                          <td>{item.Mobile}</td>
                          <td>{item.Email}</td>
                          <td>{item.Address}</td>
                          <td>{item.Username}</td>
                          <td>
                            <Button
                              variant="danger"
                              size="sm"
                              className="rounded-pill px-3"
                              onClick={() => removeUser(item.id)}
                            >
                              Remove
                            </Button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7" className="text-center">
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

export default AdminHome;
