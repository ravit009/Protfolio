import { Container, Row, Col, Image } from "react-bootstrap";

const About = () => {
  return (
    <Container fluid className="py-5 bg-dark text-light" id="about">
      <Row className="align-items-center">
        
        {/* Left Side – Image */}
        <Col md={4} className="text-center mb-4">
          <Image
            src="https://imgs.search.brave.com/h4MWJa2_5HSoojREP_8oJ97TUVGmISAR5BTqJnyi0L0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE3/MjE2NjI1Mi9waG90/by9hLXNvZnR3YXJl/LWRldmVsb3Blci1p/cy10aGlua2luZy1v/bi1pbXByb3Zpbmct/dGhlLWVmZmljaWVu/Y3ktb2YtdGhlLWFp/LXN5c3RlbS5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9WHl5/OXFnNEVsekY5eFI5/Z0FrTnQ1UE5UMUVo/ZVJiMnpTOWV6ZzQ1/Z1NiND0"
            roundedCircle
            fluid
            className="shadow-lg"
            style={{ width: "250px", height: "250px", objectFit: "cover" }}
          />
        </Col>

        {/* Right Side – Text */}
        <Col md={8}>
          <h2 className="fw-bold mb-3">About Me</h2>
          <p style={{ fontSize: "1.1rem", lineHeight: "1.7" }}>
            Hi! I’m <strong>Ravit</strong>, a passionate 
            <strong> Java Full Stack Developer</strong> who loves building
            clean, scalable and efficient web applications.  
            I enjoy solving real-world problems using modern technologies and
            writing clean, maintainable code.
          </p>

          <p style={{ fontSize: "1.1rem", lineHeight: "1.7" }}>
            I work with <strong>Java, Spring Boot, REST APIs, MySQL</strong> on the backend  
            and <strong>React, Bootstrap, JavaScript</strong> on the frontend.  
            I am constantly learning new tools and improving my skills every day.
          </p>

          <p style={{ fontSize: "1.1rem", lineHeight: "1.7" }}>
            Apart from coding, I love exploring new technologies,
            improving my problem-solving mindset, and working on personal projects.
          </p>
        </Col>

      </Row>
    </Container>
  );
};

export default About;
