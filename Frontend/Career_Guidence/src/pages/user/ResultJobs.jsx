import React, { useEffect, useState } from "react";
import { Container, Table, Button } from "react-bootstrap";
import api from "../../api/axios";
import UserNav from "../../components/UserNav";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";

function ResultJobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    // assume resume upload already called searchjob
    api.get("/api/user/getResult") // or pass data via state
      .then(res => {
        setJobs(res.data.data);
      })
      .catch(err => console.error(err));
  }, []);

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
        <h2 className="text-center mb-4">Recommended Jobs</h2>

        <div className="table-responsive">
          <Table bordered hover>
            <thead className="table-dark">
              <tr>
                <th>Company Name</th>
                <th>Job Title</th>
                <th>Location</th>
                <th>Total Vacancy</th>
                <th>Apply Website</th>
                {/*<th>Apply</th>*/}
              </tr>
            </thead>

            <tbody>
              {jobs.length > 0 ? (
                jobs.map((item, index) => (
                  <tr key={index}>
                    <td>{item[1]}</td>
                    <td>{item[2]}</td>
                    <td>{item[3]}</td>
                    <td>{item[4]}</td>
                    <td>
                      <a href={item[5]} target="_blank" rel="noreferrer">
                        Visit
                      </a>
                    </td>
                    {/*<td>
                      <Link
                        to={`/apply/${item[0]}`}
                        state={{ jobTitle: item[2], company: item[1] }}
                        className="btn btn-sm btn-primary"
                      >
                        Apply
                      </Link>
                    </td>*/}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center">
                    No Jobs Found
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
      </Container>

      <Footer />
    </>
  );
}

export default ResultJobs;
