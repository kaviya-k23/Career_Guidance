import React, { useEffect, useState } from "react";
import Footer from "../../components/Footer";
import { Container, Table, Button, Card } from "react-bootstrap";
import api from "../../api/axios";
import AdminNav from "../../components/AdminNav";

function ViewCompany() {

  const [waitingCompanies, setWaitingCompanies] = useState([]);
  const [processedCompanies, setProcessedCompanies] = useState([]);
  const [processedSearch, setProcessedSearch] = useState("");

  // 🔥 Load companies
  useEffect(() => {
    api.get("/api/admin/ViewCompany")
      .then((res) => {
        if (res.data.status === "success") {
          setWaitingCompanies(res.data.data);     // Waiting
          setProcessedCompanies(res.data.data1);  // Accepted + Rejected
        }
      })
      .catch((err) => console.error(err));
  }, []);

  // ✅ Accept
  const acceptCompany = async (id) => {
    if (!window.confirm("Are you sure to Accept this Company?")) return;

    try {
      await api.delete(`/api/aremove-user/${id}`);

      const company = waitingCompanies.find(c => c.id === id);
      company.status = "Accept";

      setWaitingCompanies(waitingCompanies.filter(c => c.id !== id));
      setProcessedCompanies([...processedCompanies, company]);

      alert("Company Accepted successfully");
    } catch (err) {
      console.error(err);
      alert("Error Accept Company");
    }
  };

  // ❌ Reject
  const rejectCompany = async (id) => {
    if (!window.confirm("Are you sure to Reject this Company?")) return;

    try {
      await api.delete(`/api/rremove-user/${id}`);

      const company = waitingCompanies.find(c => c.id === id);
      company.status = "Reject";

      setWaitingCompanies(waitingCompanies.filter(c => c.id !== id));
      setProcessedCompanies([...processedCompanies, company]);

      alert("Company Rejected successfully");
    } catch (err) {
      console.error(err);
      alert("Error Reject Company");
    }
  };

  // 🔍 Search ONLY by Company Name (Accepted / Rejected)
  const filteredProcessed = processedCompanies.filter((c) =>
    c.Name.toLowerCase().includes(processedSearch.toLowerCase())
  );

  return (
    <>
      <AdminNav />

      {/* HEADER */}
      <div
        className="d-flex align-items-center justify-content-center"
        style={{ height: "250px", backgroundColor: "#1d2671" }}
      >
        <h1 className="fw-bold text-light">Company Management</h1>
      </div>

      {/* WAITING COMPANIES (NO SEARCH) */}
      <Container className="my-5">
        <Card className="shadow-lg border-0 rounded-4">
          <Card.Body>

            <h3 className="text-center fw-bold mb-4">Waiting Companies</h3>

            <Table striped bordered hover responsive className="text-center align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Name</th>
                  <th>Reg No</th>
                  <th>Mobile</th>
                  <th>Email</th>
                  <th>Address</th>
                  <th>Username</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {waitingCompanies.length > 0 ? (
                  waitingCompanies.map(item => (
                    <tr key={item.id}>
                      <td>{item.Name}</td>
                      <td>{item.reg}</td>
                      <td>{item.Mobile}</td>
                      <td>{item.Email}</td>
                      <td>{item.Address}</td>
                      <td>{item.Username}</td>
                      <td>
                        <Button
                          size="sm"
                          variant="success"
                          className="rounded-pill px-3 me-2"
                          onClick={() => acceptCompany(item.id)}
                        >
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          className="rounded-pill px-3"
                          onClick={() => rejectCompany(item.id)}
                        >
                          Reject
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="7">No Waiting Companies</td></tr>
                )}
              </tbody>
            </Table>

          </Card.Body>
        </Card>
      </Container>

      {/* ACCEPTED / REJECTED (SEARCH BY COMPANY NAME) */}
      <Container className="my-5">
        <Card className="shadow-lg border-0 rounded-4">
          <Card.Body>

            <div className="text-center mb-4">
              <h3 className="fw-bold mb-3">Accepted / Rejected Companies</h3>
              <input
                type="text"
                className="form-control form-control-lg text-center rounded-pill shadow-sm w-50 mx-auto"
                placeholder="🔍 Search by Company Name"
                value={processedSearch}
                onChange={(e) => setProcessedSearch(e.target.value)}
              />
            </div>

            <Table striped bordered hover responsive className="text-center align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Name</th>
                  <th>Reg No</th>
                  <th>Mobile</th>
                  <th>Email</th>
                  <th>Address</th>
                  <th>Username</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredProcessed.length > 0 ? (
                  filteredProcessed.map(item => (
                    <tr key={item.id}>
                      <td>{item.Name}</td>
                      <td>{item.reg}</td>
                      <td>{item.Mobile}</td>
                      <td>{item.Email}</td>
                      <td>{item.Address}</td>
                      <td>{item.Username}</td>
                      <td
                        className="fw-bold"
                        style={{ color: item.status === "Accept" ? "green" : "red" }}
                      >
                        {item.status}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="7">No Records</td></tr>
                )}
              </tbody>
            </Table>

          </Card.Body>
        </Card>
      </Container>

      <Footer />
    </>
  );
}

export default ViewCompany;
