import "./App.css";
import desktopImage from "./img/Desktop2.png";
import cloudCard from "./img/CloudCard.png";
// import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CallIcon from "@mui/icons-material/Call";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailIcon from "@mui/icons-material/Email";
import InstagramIcon from "@mui/icons-material/Instagram";
import "bootstrap/dist/css/bootstrap.min.css";
import Container from "react-bootstrap/Container";
import Image from "react-bootstrap/Image";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
// import { Link } from "react-router-dom";

function App() {
  return (
    <div>
      <nav className="navbar">
        <ul className="navbar-list">
          <li>
            {/* <Link to="#about-us">About us</Link> */}
            <a href="#about-us">About us</a>
          </li>
          <li>
            {/* <Link to="#services">Services</Link> */}
            <a href="#services">Services</a>
          </li>
          <li>
            {/* <Link to="#services">Services</Link> */}
            <a href="#contact">Contact</a>
          </li>
          <li>
            {/* <Link to="#services">Services</Link> */}
            <a href="#notice">Notice</a>
          </li>
        </ul>
      </nav>
      <section className="section-hero">
        <div className="hero">
          <div className="hero-text-box">
            <h1 className="section-title hero-title">
              Welcome to ER Development
            </h1>
            <p className="hero-description">
              Bringing your software ideas to the cloud
            </p>
          </div>
          <Image src={desktopImage} alt="Desktop" className="hero-image" />
        </div>
        <div className="empty-space-non-blue"></div>
        <div className="aboutus grid grid-2-cols" id="about-us">
          <h1 className="title-mg-20 section-title">About Us</h1>
          <p className="about-us-text">
            At ER Development, we build modern, scalable software solutions –
            from custom web applications and cloud-native infrastructures to
            mobile apps and automation tools. Our focus is on clean code, robust
            architecture, and practical problem-solving. Whether you need a
            high-performance website, a serverless backend, or a complete cloud
            infrastructure on Azure, we deliver reliable, maintainable solutions
            tailored to your needs. We believe in transparency, clear
            communication, and long-term partnerships. No black boxes – just
            honest, professional development. Let’s turn your ideas into code.
          </p>
        </div>
        <div className="empty-space-non-blue"></div>
        <div className="services" id="services">
          <div className="empty-space-blue"></div>
          <h1 className="section-title text-center">Services</h1>
          <div className="empty-space-blue"></div>
          <Container>
            <div className="container grid grid--3-cols mg-20">
              {/* <div className="card">
                <img src={cloudCard} alt="Cloud Card" className="cloud-card" />
                <div className="card-content">
                  <div className="card-tag">
                    <span className="tag tag-static-websites">
                      Static Websites
                    </span>
                    <ul className="service-attributes">
                      <li className="service-attribute">
                        <CheckCircleIcon />
                        <span>Quick to build</span>
                      </li>
                      <li className="service-attribute">
                        <CheckCircleIcon />
                        <span>Easy to deploy</span>
                      </li>
                      <li className="service-attribute"></li>
                    </ul>
                  </div>
                </div>
              </div> */}
              {/* <div className="card">
                <img src={cloudCard} alt="Cloud Card" className="cloud-card" />
                <div className="card-content">
                  <div className="card-tag">
                    <span className="tag tag-static-websites">
                      Web Applications
                    </span>
                    <ul className="service-attributes">
                      <li className="service-attribute">
                        <CheckCircleIcon />
                        <span>Executed in the browser</span>
                      </li>
                      <li className="service-attribute">
                        <CheckCircleIcon />
                        <span>Dynamic content</span>
                      </li>
                      <li className="service-attribute"></li>
                    </ul>
                  </div>
                </div>
              </div> */}
              <Card>
                <Card.Img variant="top" src={cloudCard} />
                <Card.Body>
                  <Card.Title>Static websites</Card.Title>
                  <ListGroup as="ul">
                    <ListGroup.Item as="li">Quick to build</ListGroup.Item>
                    <ListGroup.Item as="li">Easy to deploy</ListGroup.Item>
                  </ListGroup>
                </Card.Body>
              </Card>
              <Card>
                <Card.Img variant="top" src={cloudCard} />
                <Card.Body>
                  <Card.Title>Web Applications</Card.Title>
                  <ListGroup as="ul">
                    <ListGroup.Item as="li">
                      Executed in the browser
                    </ListGroup.Item>
                    <ListGroup.Item as="li">Dynamic content</ListGroup.Item>
                  </ListGroup>
                </Card.Body>
              </Card>
              <Card>
                <Card.Img variant="top" src={cloudCard} />
                <Card.Body>
                  <Card.Title>Virtual Networks</Card.Title>
                  <ListGroup as="ul">
                    <ListGroup.Item as="li">Scalable</ListGroup.Item>
                    <ListGroup.Item as="li">Cost efficient</ListGroup.Item>
                  </ListGroup>
                </Card.Body>
              </Card>
              {/* <div className="card">
                <img src={cloudCard} alt="Cloud Card" className="cloud-card" />
                <div className="card-content">
                  <div className="card-tag">
                    <span className="tag tag-static-websites">
                      Virtual Networks
                    </span>
                  </div>
                  <ul className="service-attributes">
                    <li className="service-attribute">
                      <CheckCircleIcon />
                      <span>Scalable</span>
                    </li>
                    <li className="service-attribute">
                      <CheckCircleIcon />
                      <span>Cost efficient</span>
                    </li>
                    <li className="service-attribute"></li>
                  </ul>
                </div>
              </div> */}
            </div>
          </Container>
          <div className="empty-space-blue"></div>
          <div className="empty-space-blue"></div>
        </div>
        <div className="contact" id="contact">
          <div className="empty-space-non-blue"></div>
          <div className="grid grid-2-cols">
            <h1 className="contact title-mg-20 section-title">Contact</h1>
            <ul className="contact-options">
              {/* <li className="contact-option grid grid-2-cols">
                <CallIcon className="contact-icon" />
                <p className="contact-option-text">+49 176 43474925</p>
              </li> */}
              <Container>
                <Card>
                  <Row>
                    <Col>
                      <Card.Body>
                        <WhatsAppIcon className="contact-icon mg-bt-15" /> +49
                        176 43474925
                      </Card.Body>
                    </Col>
                  </Row>
                </Card>
              </Container>
              <Container>
                <Card>
                  <Row>
                    <Col>
                      <Card.Body>
                        <CallIcon className="contact-icon mg-bt-15" /> +49 176
                        43474925
                      </Card.Body>
                    </Col>
                  </Row>
                </Card>
              </Container>
              <Container>
                <Card>
                  <Row>
                    <Col>
                      <Card.Body>
                        <EmailIcon className="contact-icon mg-bt-15" />
                        erahmiev@gmail.com
                      </Card.Body>
                    </Col>
                  </Row>
                </Card>
              </Container>
              <Container>
                <Card>
                  <Row>
                    <Col>
                      <Card.Body>
                        <InstagramIcon className="contact-icon mg-bt-15" />
                        er_development
                      </Card.Body>
                    </Col>
                  </Row>
                </Card>
              </Container>

              {/* <WhatsAppIcon className="contact-icon" />
              <Card.Body>+49 176 43474925</Card.Body> */}

              {/* <li className="contact-option grid grid-2-cols">
                <WhatsAppIcon className="contact-icon" />
                <p className="contact-option-text">+49 176 43474925</p>
              </li> */}
              {/* <Card>
                <Card.Body>+49 176 43474925</Card.Body>
              </Card> */}
              {/* <li className="contact-option grid grid-2-cols">
                <EmailIcon className="contact-icon" />
                <p className="contact-option-text">erahmiev@gmail.com</p>
              </li> */}
              {/* <Card>
                <Card.Body>erahmiev@gmail.com</Card.Body>
              </Card> */}
              {/* <li className="contact-option grid grid-2-cols">
                <InstagramIcon className="contact-icon" />
                <p className="contact-option-text">er_development</p>
              </li> */}
              {/* <Card>
                <Card.Body>er_development</Card.Body>
              </Card> */}
            </ul>
          </div>
          <div className="empty-space-non-blue"></div>
        </div>
        <div className="contact-us" id="notice">
          <div className="empty-space-blue"></div>
          <div className="grid grid-2-cols">
            <h1 className="section-title title-mg-20">Site Notice</h1>
          </div>
          <div className="empty-space-blue"></div>
          <div className="notice-content grid grid-2-cols">
            <div className="title-mg-20">
              <h3 className="section-title">Impressum</h3>

              <p>
                Evsin Rahmiev
                <br />
                ER Development
                <br />
                Kallstadter Str. 2<br />
                68309 Mannheim
              </p>

              <h4>Kontakt</h4>
              <p>
                Telefon: +49176 43474925
                <br />
                E-Mail: erahmiev@gmail.com
              </p>

              <h4>Berufsbezeichnung und berufsrechtliche Regelungen</h4>
              <p>
                Berufsbezeichnung:
                <br />
                &quot;Anwendungs-Supporter, Kunden
                Einf&uuml;hrung/Implementierungsmanager f&uuml;r DMS (Therefore
                und b&uuml;roarchiv)&quot;
              </p>
              <p>
                Verliehen in:
                <br />
                Deutschland
              </p>
              <h4>
                Verbraucher&shy;streit&shy;beilegung/Universal&shy;schlichtungs&shy;stelle
              </h4>
              <p>
                Wir sind nicht bereit oder verpflichtet, an
                Streitbeilegungsverfahren vor einer
                Verbraucherschlichtungsstelle teilzunehmen.
              </p>

              <p>
                Quelle:{" "}
                <a href="https://www.e-recht24.de/impressum-generator.html">
                  https://www.e-recht24.de/impressum-generator.html
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
