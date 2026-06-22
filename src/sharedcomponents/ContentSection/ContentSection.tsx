import { Container,Row,Col,Button } from "react-bootstrap";
import "./ContentSection.css"

interface ContentSectionProps{
    title : string;
    text : string;
    image : string;
    imageAlt : string;
    imageOnLeft ? : boolean;
    showArrow ? : boolean;
    showButton ? : boolean;
    buttonText ? : string;
    headingSize ? : "display-4" | "display-5";

}

const ContentSection =({
    title, 
    text, 
    image, 
    imageAlt, 
    imageOnLeft = false, 
    showArrow = false, 
    showButton = false, 
    buttonText = "Contact Us", 
    headingSize = "display-5"
    } : ContentSectionProps) => {
        return(
            <section className="py-5 section">
                <Container>
                    <Row className="align-items-center gy-4">
                        <Col xs={12} lg={6} className={`text-center ${imageOnLeft ? "order-lg-1": "order-lg-2"} order-2`}>
                            <img src={image} alt={imageAlt} className="img-fluid" />
                        </Col>
                        <Col xs={12} lg={6} className={`text-center text-lg-start ${imageOnLeft ? "order-lg-2" : "order-lg-1"} order-1`}>
                            <h1 className={`fw-bold ${headingSize} mb-3 sec-title`}>{title}</h1>
                            <p className="text-muted mb-4 sec-description">{text}</p>
                            {showButton && (
                                <Button className="btn-contact px-4 text-uppercase">{buttonText}</Button>
                            )}
                            {showArrow && (
                                <a href="#" className="fs-4 text-dark arrow-btn">
                                    <img src="/assets/images/Arrow1.svg"/>
                                </a>
                            )}
                        </Col>
                    </Row>
                </Container>
            </section>
        )
}
export default ContentSection