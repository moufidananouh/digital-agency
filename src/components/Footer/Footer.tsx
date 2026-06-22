import { Container, Row, Col } from "react-bootstrap"
import "./Footer.css"

const resources = ["Guides", "Blog", "Customer Stories", "Glossary"]
const company = ["About Us", "Careers", "Partners", "Contact Us"]
const social =["LinkedIn", "Facebook", "Instagram", "Twitter"]

const Footer = () =>{
    return (
        <footer className="footer-sec py-5">
            <Container>
                <Row className="gy-4">
                    <Col xs={12} sm={6} lg={3} className="text-center">
                        <h5 className="footer-heading fw-bold">Digital Agency</h5>
                        <p className="footer-text">Building digital products, <br/>brands & experience</p>
                    </Col>

                    <Col xs={12} sm={6} lg={3} className="text-center">
                        <h5 className="footer-heading fw-bold">Resources</h5>
                        <ul className="footer-list">
                            {resources.map((item)=>(
                                <li key={item} className="mb-2">
                                    <a href="#" className="footer-link">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </Col>

                    <Col xs={12} sm={6} lg={3} className="text-center">
                        <h5 className="footer-heading fw-bold">Company</h5>
                        <ul className="footer-list">
                            {company.map((item)=>(
                                <li key={item} className="mb-2">
                                    <a href="#" className="footer-link">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </Col>

                    <Col xs={12} sm={6} lg={3} className="text-center">
                        <h5 className="footer-heading fw-bold">Social Media</h5>
                        <ul className="footer-list">
                            {social.map((item)=>(
                                <li key={item} className="mb-2">
                                    <a href="#" className="footer-link">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </Col>
                </Row>

                <Row>
                    <Col className="text-center mt-5">
                        <p className="footer-copyright mb-0">© Matheus. Todos os direitos reservados</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    )
}
export default Footer
