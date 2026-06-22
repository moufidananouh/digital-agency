import "bootstrap/dist/css/bootstrap.min.css";
import AppNavBar from "./components/AppNavBar/AppNavBar";
/*import Hero from "./components/Hero/Hero";*/
import TrustedCompanies from "./components/TrustedCompanies/TrustedCompanies";
import ContentSection from "./sharedcomponents/ContentSection/ContentSection";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import "./App.css"


function App(){
  return (
    <div>
      <AppNavBar/>
      {/*<Hero/>*/}
      <ContentSection
        title="Building digital products, brands & experience"
        text="Digital Agency is your online team mangement tool that easy and prompt"
        image="/assets/images/business-people-discussing-business-idea.svg"
        imageAlt="Team discussing business ideas"
        imageOnLeft={false}
        showButton={true}
        headingSize="display-4"
        />

      <TrustedCompanies/>

      {/*Branding & Design */}
      <ContentSection
        title="Branding & Design system"
        text="Commonly used in the graphic, print & publishing industris for previewing visual layout and mockups"
        image="/assets/images/designer-team-working-on-creative-design.svg"
        imageAlt="Designer team working on creative design"
        imageOnLeft={true}
        showArrow={true}
        />

        {/*Custom & Plugin Development */}
      <div style={{position:"relative"}}>
        <div className="section-glow"></div>
          <ContentSection
            title="Custom & Plugin Development"
            text="Commonly used in the graphic, print & publishing industris for previewing visual layout and mockups"
            image="/assets/images/businessman-analyzing-data.png"
            imageAlt="Businessman analyzing data"
            imageOnLeft={false}
            showArrow={true}
          />
      </div>

      <Testimonials/>

      <div className="bepart-card">
        <ContentSection
          title="Be a part of the next big thing"
          text="We work with Brans, Startups, to SMEs. Colaborate for more impact and growt"
          image="/assets/images/customer-support.png"
          imageAlt="Customer Support"
          imageOnLeft={true}
          showButton={true}
          />
      </div>

      <Footer/>
    </div>
  )
}
export default App;