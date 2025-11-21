import { useState } from "react";
import axios from "axios";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";


const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  // Handle Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const response = await axios.post("http://localhost:8080/api/contact", formData);

      if (response.status === 200) {
        setStatus("Message Sent Successfully!");
        setFormData({ name: "", email: "", message: "" });
      }
    } catch (error) {
      setStatus("Failed to send message! Try again.");
    }
  };

  return (
    <Container fluid className="py-5 bg-light" id="contact">
      <h2 className="text-center fw-bold mb-4">Contact Me</h2>

      <Row className="justify-content-center">

        {/* Left Side */}
        <Col md={5} className="mb-4">
          <h4 className="fw-bold mb-3">Let’s Connect</h4>
          <p>Feel free to reach out for collaborations or queries. I’ll be happy to connect with you!</p>

          <p className="mt-4">
            <FaEnvelope className="me-2 text-primary" />
            <strong>Email:</strong>
            <a href="mailto:ravityadav2003@gmail.com"> ravityadav2003@gmail.com</a>
          </p>

          <p>
            <FaPhone className="me-2 text-primary" />
            <strong>Phone:</strong> +91 9599538068
          </p>

          <div className="d-flex mt-3">
            <a href="https://www.linkedin.com/in/ravit-b66957226?" target="_blank" className="me-3 contact-icon">
              <FaLinkedin size={28} />
            </a>
            <a href="#" target="_blank" className="me-3 contact-icon">
              <FaGithub size={28} />
            </a>
            <a href="https://www.instagram.com/ravit009?" target="_blank" className="me-3 contact-icon">
              <FaInstagram size={28} />
            </a>
          </div>
        </Col>

        {/* Right Side - Contact Form */}
        <Col md={5}>
          <Form onSubmit={handleSubmit} className="p-4 shadow-lg rounded bg-white">
            
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control 
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control 
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Message</Form.Label>
              <Form.Control 
                as="textarea"
                rows={4}
                name="message"
                placeholder="Your message..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Button variant="dark" size="lg" className="w-100" type="submit">
              Send Message
            </Button>

            {status && (
              <p className="text-center mt-3 fw-bold">
                {status}
              </p>
            )}

          </Form>
        </Col>
      </Row>

      <style>
        {`
          .contact-icon {
            color: #000;
            transition: transform 0.3s ease, color 0.3s ease;
          }
          .contact-icon:hover {
            transform: translateY(-5px);
            color: #0d6efd;
          }
        `}
      </style>
    </Container>
  );
};

export default Contact;
