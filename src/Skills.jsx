import { Container, Row, Col, ProgressBar } from "react-bootstrap";

function Skills ({theme}) {
  return (
    <div className={`text-center p-5 ${theme === "dark" ? "bg-dark text-white" : "bg-light text-dark"}`}>
    <Container fluid className="py-5 bg-dark text-light" id="skills">
      <h2 className="text-center fw-bold mb-4">My Skills</h2>

      <Row className="mt-4">

        {/* Frontend Skills */}
        <Col md={6} lg={3} className="mb-4">
          <h4 className="fw-bold mb-3 text-warning">Frontend</h4>
          <p>React JS</p>
          <ProgressBar now={90} className="mb-3" />
          <p>JavaScript</p>
          <ProgressBar now={85} className="mb-3" />
          <p>HTML / CSS</p>
          <ProgressBar now={95} className="mb-3" />
          <p>Bootstrap / React-Bootstrap</p>
          <ProgressBar now={90} />
        </Col>

        {/* Backend Skills */}
        <Col md={6} lg={3} className="mb-4">
          <h4 className="fw-bold mb-3 text-warning">Backend</h4>
          <p>Java</p>
          <ProgressBar now={90} className="mb-3" />
          <p>Spring Boot</p>
          <ProgressBar now={80} className="mb-3" />
          <p>REST API</p>
          <ProgressBar now={85} className="mb-3" />
         
        </Col>

        {/* Database Skills */}
        <Col md={6} lg={3} className="mb-4">
          <h4 className="fw-bold mb-3 text-warning">Database</h4>
          <p>MySQL</p>
          <ProgressBar now={85} className="mb-3" />
          <p>MongoDB</p>
          <ProgressBar now={70} className="mb-3" />
         
        </Col>

        {/* Tools Skills */}
        <Col md={6} lg={3} className="mb-4">
          <h4 className="fw-bold mb-3 text-warning">Tools & Other</h4>
          
          <p>Postman</p>
          <ProgressBar now={80} className="mb-3" />
          <p>VS Code / EclipseIDE</p>
          <ProgressBar now={90} className="mb-3" />
         
        </Col>
      </Row>
    </Container>
    </div>
  );
};

export default Skills;
