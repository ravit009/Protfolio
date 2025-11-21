import { Navbar, Nav, Container, Button } from "react-bootstrap";




function MyNavbar({ toggleTheme, theme }) {
return (
<Navbar bg={theme === "dark" ? "dark" : "light"} variant={theme === "dark" ? "dark" : "light"} expand="lg" sticky="top">
<Container>
<Navbar.Brand href="#">Protfolio</Navbar.Brand>
<Navbar.Toggle />
<Navbar.Collapse>
<Nav className="ms-auto">
<Nav.Link href="#about">About</Nav.Link>
<Nav.Link href="#projects">Projects</Nav.Link>
<Nav.Link href="#contact">Contact</Nav.Link>
<Button onClick={toggleTheme} className="ms-3" variant="outline-primary">
{theme === "dark" ? "Light Mode" : "Dark Mode"}
</Button>
</Nav>
</Navbar.Collapse>
</Container>
</Navbar>
);
}

export default MyNavbar