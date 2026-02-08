import React, { useEffect, useState } from "react";
import Footer from "../../components/Footer";
import {
  Container,
  Row,
  Col,
  Table,
  Button,
  Card,
  Form,
  Modal
} from "react-bootstrap";
import api from "../../api/axios";
import CompanyNav from "../../components/CompanyNav";

function Viewjob() {
  const [jobs, setJobs] = useState([]);
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);

  const [editData, setEditData] = useState({
    Location: "",
    TotalVacancy: "",
    Website: "",
    Description: ""
  });

  // 🔥 Load jobs
  useEffect(() => {
    api.get("/api/admin/Viewjob").then((res) => {
      if (res.data.status === "success") {
        setJobs(res.data.data);
      }
    });
  }, []);

  // 🔥 Remove job
  const removeJob = async (id) => {
    if (!window.confirm("Remove this job?")) return;
    await api.delete(`/api/remove-juser/${id}`);
    setJobs(jobs.filter((j) => j.id !== id));
  };

  // 🔥 Open modal
  const handleEdit = (job) => {
    setEditId(job.id);
    setEditData({
      Location: job.Location,
      TotalVacancy: job.TotalVacancy,
      Website: job.Website,
      Description: job.Description
    });
    setShow(true);
  };

  // 🔥 Save update
  const handleUpdate = async () => {
    await api.put(`/api/update-job/${editId}`, editData);

    setJobs(
      jobs.map((job) =>
        job.id === editId ? { ...job, ...editData } : job
      )
    );

    alert("Job updated successfully");
    setShow(false);
  };

  return (
    <>
      <CompanyNav />

      {/* HEADER */}
      <div
        className="d-flex align-items-center justify-content-center"
        style={{ height: "250px", backgroundColor: "#1d2671" }}
      >
        <h1 className="fw-bold text-light">Company Home</h1>
      </div>

      {/* TABLE */}
      <Container className="my-5">
        <Row>
          <Col>
            <Card className="shadow-lg rounded-4">
              <Card.Body>
                <h3 className="text-center fw-bold mb-4">
                  View Job Details
                </h3>

                <Table bordered hover responsive className="text-center">
                  <thead className="table-dark">
                    <tr>
                      <th>Company</th>
                      <th>Job</th>
                      <th>Location</th>
                      <th>Vacancy</th>
                      <th>Website</th>
                      <th>Description</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {jobs.map((job) => (
                      <tr key={job.id}>
                        <td>{job.Companyname}</td>
                        <td>{job.JobTitle}</td>
                        <td>{job.Location}</td>
                        <td>{job.TotalVacancy}</td>
                        <td>{job.Website}</td>
                        <td>{job.Description}</td>
                        <td>
                          <Button
                            size="sm"
                            variant="warning"
                            onClick={() => handleEdit(job)}
                          >
                            Edit
                          </Button>{" "}
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => removeJob(job.id)}
                          >
                            Remove
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* 🔥 EDIT MODAL */}
      <Modal show={show} onHide={() => setShow(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Job Details</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Location</Form.Label>
            <Form.Control
              value={editData.Location}
              onChange={(e) =>
                setEditData({ ...editData, Location: e.target.value })
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Total Vacancy</Form.Label>
            <Form.Control
              type="number"
              value={editData.TotalVacancy}
              onChange={(e) =>
                setEditData({
                  ...editData,
                  TotalVacancy: e.target.value
                })
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Website</Form.Label>
            <Form.Control
              value={editData.Website}
              onChange={(e) =>
                setEditData({ ...editData, Website: e.target.value })
              }
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={editData.Description}
              onChange={(e) =>
                setEditData({
                  ...editData,
                  Description: e.target.value
                })
              }
            />
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleUpdate}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      <Footer />
    </>
  );
}

export default Viewjob;
