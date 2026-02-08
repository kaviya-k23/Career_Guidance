import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Carousel } from "react-bootstrap";

export default function Index() {
  return (
    <>
      {/* Carousel Section */}
      <Carousel
        fade
        interval={3000}
        controls={true}
        indicators={true}
        pause="hover"
      >
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="/src/assets/Image/banner1.jpg"
            alt="Career Guidance"
            style={{ height: "90vh", objectFit: "cover" }}
          />
          <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-4">
            <h1 className="fw-bold">Career Guidance System</h1>
            <p className="fs-5">
              A smart platform to help students discover the right career path
              based on their interests, skills, and academic background.
            </p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="/src/assets/Image/banner2.jpg"
            alt="Career Analysis"
            style={{ height: "90vh", objectFit: "cover" }}
          />
          <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-4">
            <h1 className="fw-bold">Smart Career Analysis</h1>
            <p className="fs-5">
              Analyzes aptitude, preferences, and performance to recommend
              suitable courses and career options.
            </p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="/src/assets/Image/banner3.jpg"
            alt="Future Planning"
            style={{ height: "90vh", objectFit: "cover" }}
          />
          <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-4">
            <h1 className="fw-bold">Plan Your Future Career</h1>
            <p className="fs-5">
              Make informed career decisions with personalized guidance and
              expert recommendations.
            </p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
      {/* Footer */}
      <footer className="bg-dark text-light text-center py-4">
        <p className="mb-1 fw-semibold">
          © {new Date().getFullYear()} All Rights Reserved by Career Guidance System
        </p>
      </footer>
    </>
  );
}
