import { Container, Row, Col, Card, Button } from "react-bootstrap";

const Projects = () => {
  return (
    <Container fluid className="py-5 bg-light" id="projects">
      <h2 className="text-center fw-bold mb-4">My Projects</h2>

      <Row className="justify-content-center">
        <Col md={6} lg={4}>
          <Card className="shadow-lg border-0 project-card">
            <Card.Img 
              variant="top" 
              src="https://imgs.search.brave.com/WwpR8425pyWXYlHBfduCLVfS8jGZfvHcxGc4eZ6CROY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTE1/NzE4MTk3My9waG90/by9naXJscy13aXRo/LXNob3BwaW5nLWJh/Z3MtaHVnZ2luZy5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/MWotZUV0QUZZdG1U/cEFCNFVSUUkxM3E0/MVB3TTY4UWFib0R6/cWNFa1BrOD0" 
              style={{ height: "220px", objectFit: "cover" }}
            />
            <Card.Body>
              <Card.Title className="fw-bold">E-Commerce Clothing Website</Card.Title>
              <Card.Text style={{ lineHeight: "1.6" }}>
                A fully responsive e-commerce website for clothing items.
                Built using React, Bootstrap, and integrated shopping cart features.
                Clean UI, fast performance and user-friendly layout.
              </Card.Text>

              <div className="d-flex justify-content-between mt-3">
                <Button variant="dark" href="#" target="_blank">
                  Live Demo
                </Button>
                <Button variant="outline-dark" href="#" target="_blank">
                  GitHub
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Card Hover Animation */}
      <style>
        {`
          .project-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }
          .project-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 15px 25px rgba(0,0,0,0.2);
          }
        `}
      </style>
    </Container>
  );
};

export default Projects;
