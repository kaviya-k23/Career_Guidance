import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';


export default function Footer() {
  return (
    <>   
  {/* Footer */}
  <footer className="bg-dark text-light text-center py-4">
  <p className="mb-1 fw-semibold"> © {new Date().getFullYear()} All Rights Reserved by Career Guidence  </p>

</footer>

    </>
  );
}
