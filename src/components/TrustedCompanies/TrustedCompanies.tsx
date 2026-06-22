import { Container, Row, Col } from "react-bootstrap";
import "./TrustedCompanies.css"

const logos = [
    {
        src: "/assets/images/spotify-logo.svg", alt:"Spotify"
    },
    {
        src: "/assets/images/slack-logo.svg", alt:"Slack"
    },
    {
        src: "/assets/images/dropbox-logo.svg", alt:"Dropbox"
    },
    {
        src: "/assets/images/zoom-logo.svg", alt:"Zoom"
    }
]

const TrustedCompanies = ()=>{
    return(
        <section className="py-5 trusted-sec">
            <Container>
                <p className="text-center text-muted small mb-4 trusted-title">Trusted by 4,000+ companies</p>
                <div className="logo-frame">
                    <Row className="align-items-center justify-content-between gy-3">
                        {logos.map((logo) =>(
                            <Col key={logo.alt} xs={6} sm={3} className="text-center">
                                <img src={logo.src} alt={logo.alt} className="img-fluid logo-img"/>
                            </Col>
                    ))}
                    </Row>
                </div>
            </Container>
        </section>
    )
}
export default TrustedCompanies
