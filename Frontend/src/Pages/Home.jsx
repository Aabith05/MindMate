import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Button,
  Card,
} from "react-bootstrap";
import {
  ArrowRight,
  Sparkles,
  Users,
  Target,
  Heart,
  BookOpen,
} from "lucide-react";

import HeroSection from "./HeroSection"; 
import { useTheme } from "../Context/ThemeContext"; 
import playGame from "../assets/playGame.svg"; 

const features = [
  {
    icon: <BookOpen size={32} className="text-primary" />,
    title: "Interactive Games",
    description: "Engaging cognitive development games designed by specialists",
  },
  {
    icon: <Users size={32} className="text-info" />,
    title: "Peer Support",
    description: "Connect with others on similar journeys through group chat",
  },
  {
    icon: <Heart size={32} className="text-danger" />,
    title: "Expert Care",
    description: "Direct access to certified cognitive development specialists",
  },
  {
    icon: <Target size={32} className="text-success" />,
    title: "Personalized Goals",
    description: "Tailored learning paths that adapt to your progress",
  },
];

const accentGradients = {
  blue: ["#60a5fa", "#3b82f6"],
  purple: ["#a78bfa", "#7c3aed"],
  green: ["#34d399", "#059669"],
  yellow: ["#facc15", "#eab308"],
  red: ["#fca5a5", "#f43f5e"],
  orange: ["#fb923c", "#ea580c"],
};

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { color, theme } = useTheme(); // ✅ include theme

  const handleSearch = () => {
    if (searchQuery.trim()) {
      console.log("Searching for:", searchQuery);
    }
  };

  const gradient = accentGradients[color] || accentGradients.blue;

  return (
    <div>
      {/* ✅ Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <section
        className={`py-5 ${theme === "dark" ? "bg-dark text-light" : "bg-light text-dark"}`}
      >
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold">Supporting Every Step of Your Journey</h2>
            <p className="text-secondary">
              Our comprehensive platform provides the tools, community, and
              expert support needed for meaningful cognitive development.
            </p>
          </div>

          <Row>
            {features.map((feature, index) => (
              <Col key={index} md={6} lg={3} className="mb-4">
                <Card className="h-100 text-center shadow-sm border-0 rounded-4">
                  <Card.Body>
                    <div className="mb-3">{feature.icon}</div>
                    <Card.Title>{feature.title}</Card.Title>
                    <Card.Text className="text-secondary">
                      {feature.description}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Games Section */}
      <section
        className={`py-5 ${theme === "dark" ? "bg-dark text-light" : "bg-light text-dark"}`}
      >
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="mb-4 mb-md-0">
              <h2 className="fw-bold mb-3">Explore Our Games</h2>
              <p className="text-secondary">
                Play fun and interactive games designed to boost memory, focus,
                and problem-solving skills while enjoying the process.
              </p>
              <Button
                href="/games"
                size="lg"
                style={{
                  background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`,
                  border: "none",
                }}
              >
                Visit Games <ArrowRight className="ms-2" />
              </Button>
            </Col>

            <Col md={6} className="d-flex justify-content-end">
              <img
                src={playGame}
                alt="Games"
                className="img-fluid rounded-4"
                style={{ maxWidth: "60%" }}
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* About Us Section */}
      <section
        className={`py-5 ${theme === "dark" ? "bg-dark text-light" : "bg-white text-dark"}`}
      >
        <Container className="text-center">
          <h2 className="fw-bold mb-3">About Us</h2>
          <p className="text-secondary mx-auto" style={{ maxWidth: "700px" }}>
            At <strong>MindMate</strong>, we are dedicated to helping individuals
            unlock their true potential through personalized learning paths,
            expert care, and an engaging community. Our mission is to make
            cognitive growth both fun and impactful.
          </p>
          <Button
            href="/contact"
            size="lg"
            variant="light"
            className="px-4 fw-semibold"
            style={{
              backgroundColor: "#fff",
              color: gradient ? gradient[1] : color,
              border: `2px solid ${gradient ? gradient[1] : color}`,
            }}
          >
            Get in Touch
          </Button>
        </Container>
      </section>

      {/* CTA Section */}
      <section
        className="text-center py-5"
        style={{
          background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`,
          color: "white",
        }}
      >
        <Container>
          <h2 className="fw-bold mb-3">Ready to Begin Your Growth Journey?</h2>
          <p className="lead mb-4">
            Join thousands of users who are discovering their potential through
            our supportive cognitive development platform.
          </p>
          <Button
            size="lg"
            variant="light"
            className="px-4 fw-semibold"
            style={{
              backgroundColor: "#fff",
              color: gradient ? gradient[1] : color,
              border: `2px solid ${gradient ? gradient[1] : color}`,
            }}
          >
            Get Started Today
          </Button>
        </Container>
      </section>

      {/* Services Section */}
      <section
        className={`py-5 ${theme === "dark" ? "bg-dark text-light" : "bg-light text-dark"}`}
      >
        <Container>
          <h2 className="fw-bold text-center mb-5">Our Services</h2>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="h-100 text-center shadow-sm border-0 rounded-4">
                <Card.Body>
                  <Sparkles size={36} className="text-warning mb-3" />
                  <Card.Title>AI Assessments</Card.Title>
                  <Card.Text className="text-secondary">
                    Personalized AI-powered skill assessments to guide your
                    learning journey.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 text-center shadow-sm border-0 rounded-4">
                <Card.Body>
                  <Users size={36} className="text-primary mb-3" />
                  <Card.Title>Community Support</Card.Title>
                  <Card.Text className="text-secondary">
                    Connect with peers and experts to stay motivated and grow
                    together.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 text-center shadow-sm border-0 rounded-4">
                <Card.Body>
                  <Target size={36} className="text-success mb-3" />
                  <Card.Title>Goal Tracking</Card.Title>
                  <Card.Text className="text-secondary">
                    Track your progress with personalized goals and milestones
                    designed for you.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Home;
