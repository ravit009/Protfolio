import { Container } from "react-bootstrap";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <Container className="text-center">

        {/* Name */}
        <h4 className="fw-bold mb-3">Ravit</h4>

        {/* Social Icons */}
        <div className="d-flex justify-content-center mb-3">
          <a href="https://www.linkedin.com/in/ravit-b66957226?" className="footer-icon me-3">
            <FaLinkedin size={28} />
          </a>
          <a href="#" className="footer-icon me-3">
            <FaGithub size={28} />
          </a>
          <a href="https://www.instagram.com/ravit009?" className="footer-icon">
            <FaInstagram size={28} />
          </a>
        </div>

        {/* Copyright */}
        <p className="mb-0">
          © {new Date().getFullYear()} Ravit. All Rights Reserved.
        </p>
      </Container>

      {/* Hover Animation */}
      <style>
        {`
          .footer-icon {
            color: #fff;
            transition: all 0.3s ease;
          }
          .footer-icon:hover {
            color: #0d6efd;
            transform: translateY(-5px);
          }
        `}
      </style>
    </footer>
  );
};

export default Footer;
