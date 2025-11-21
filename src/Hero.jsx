import { Container, Button } from "react-bootstrap";



function Hero({ theme }) {
return (
<div className={`text-center p-5 ${theme === "dark" ? "bg-dark text-white" : "bg-light text-dark"}`}>
<Container>
<img
src="https://imgs.search.brave.com/swzkaIBcsLgkf7Bm8AilszCTOfOR1RIaTYXSYbozjRc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDEv/MjI2Lzg0My9zbWFs/bC93ZWItZGV2ZWxv/cGVyLWlzLXdyaXRp/bmctY29kZS5qcGc"
alt="Profile"
style={{ width: "150px", borderRadius: "50%", marginBottom: "20px" }}
/>
<h1>Hello, I'm <span style={{ color: "#0d6efd" }}>Ravit</span></h1>
<p>Java Full Stack Devloper 
    Specializing in web Technologies </p>


<Button variant="primary" href="" download>
Download Resume
</Button>
</Container>
</div>
);
}


export default Hero;