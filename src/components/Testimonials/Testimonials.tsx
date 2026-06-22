import { useState,useEffect } from "react";
import { Carousel, Container } from "react-bootstrap";
import "./testimonials.css";

interface Testimonial {
    id: number;
    name: string;
    image: string;
    text: string;
}

const testimonial : Testimonial [] = [
    {
        id: 1,
        name: "Andrew Rathore",
        image: "/assets/images/whitemanavatar.svg",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ullamcorper scelerisque mi, in malesuada felis malesuada vel."
    },
    {
        id: 2,
        name: "Vera Duncan",
        image: "/assets/images/whitewomenavatar.svg",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ullamcorper scelerisque mi, in malesuada felis malesuada vel."
    },
    {
        id: 3,
        name: "Mark Smith",
        image: "/assets/images/blackavatar.svg",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ullamcorper scelerisque mi, in malesuada felis malesuada vel."
    },
    {
        id: 4,
        name: "Joe Mo",
        image: "/assets/images/whitemanavatar.svg",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ullamcorper scelerisque mi, in malesuada felis malesuada vel."
    },
    {
        id: 5,
        name: "Ella Beith",
        image: "/assets/images/whitewomenavatar.svg",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ullamcorper scelerisque mi, in malesuada felis malesuada vel."
    },
]


const Testimonials = () =>{
    const [isMobile, setIsMobile] = useState(window.innerWidth < 992)
    const [index, setIndex] = useState(0)

    useEffect(()=>{
        const handleResize = () => setIsMobile(window.innerWidth < 992)
        window.addEventListener("resize" , handleResize)
        return ()=> window.removeEventListener("resize" , handleResize)
    }, [])

    const visibleCount = isMobile ? 1 : 3 
    const maxIndex = testimonial.length - visibleCount

    const handleSelect = (selectdIndex : number) =>{
        setIndex(selectdIndex)
    }

    const slides = Array.from ({length: maxIndex + 1} , (_,i) =>
        testimonial.slice(i, i+ visibleCount)
    )
    return (
        <section className="testimonial-sec py-5">
            <Container>
                <div className="text-center mb-5">
                    <p className="testimonial-label">TESTIMONIALS</p>
                    <h2 className="testimonial-title fw-bold">Read What Other <br/> Have To Say</h2>
                </div>

                <Carousel activeIndex={index} onSelect={handleSelect} indicators={true} controls={false} interval={null}
                className="testimonial-carousel">
                    {slides.map((slide,i) =>(
                        <Carousel.Item key={i}>
                            <div className="d-flex justify-content-between gap-3 pb-4">
                                {slide.map((t) => (
                                    <div key={t.id} className="testimonial-card">
                                        <img src={t.image} alt={t.name} className="testimonial-avatar"/>
                                        <h4 className="testimonial-name">{t.name}</h4>
                                        <p className="testimonial-text">{t.text}</p>
                                    </div>
                                ))}
                            </div> 
                        </Carousel.Item>
                    )

                    )}
                </Carousel>
            </Container>
        </section>
    )

}
export default Testimonials