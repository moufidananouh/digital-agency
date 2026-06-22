import { Navbar as BSNavbar, Nav, Container } from "react-bootstrap";
import './AppNavBar.css'

const AppNavBar =() =>{
    return(
        <div style={{position : "relative"}}>
            <div className="glow"></div>
            <BSNavbar expand="lg" className="py-3">
                <Container fluid="xl">
                    <BSNavbar.Brand href="#" className="fw-bold nav-title">
                        DIGITAL AGENCY
                    </BSNavbar.Brand>
                    <BSNavbar.Toggle aria-controls="main-nav"/>
                    <BSNavbar.Collapse id="main-nav">
                        <Nav className="ms-auto" gap-lg-3>
                            <Nav.Link href="#home">home</Nav.Link>
                            <Nav.Link href="#about">about</Nav.Link>
                            <Nav.Link href="#testimonials">testimonials</Nav.Link>
                            <Nav.Link href="#contact">contact</Nav.Link>
                        </Nav>
                    </BSNavbar.Collapse>
                </Container>
            </BSNavbar>
        </div>
    )
}
export default AppNavBar