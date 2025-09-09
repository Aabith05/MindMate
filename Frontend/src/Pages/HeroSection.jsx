import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { BookOpen, Brain, Zap, TrendingUp, Award } from "lucide-react";
import brainLearning from "../assets/brainpic.jpeg";
import "./HeroSection.css";
import DNAAnimation from "./DNAAnimation";
import { useTheme } from "../Context/ThemeContext"; // ✅ Import theme context

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { color, theme } = useTheme(); // ✅ theme: "light" or "dark"

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const learningStats = [
    { icon: BookOpen, label: "Courses", value: "500+" },
    { icon: Brain, label: "Skills", value: "100+" },
    { icon: Award, label: "Certificates", value: "50+" },
    { icon: TrendingUp, label: "Growth", value: "95%" },
  ];

  // ✅ Conditional text colors
  const headingColor = theme === "dark" ? "text-white" : "text-dark";
  const subTextColor = theme === "dark" ? "text-white-50" : "text-muted";
  const bgColor = theme === "dark" ? "bg-dark text-white" : "bg-white text-dark";

  return (
    <section
      className={`min-h-screen ${bgColor} d-flex align-items-center position-relative overflow-hidden`}
    >
      {/* ✅ DNA Background with chosen theme color */}
      <DNAAnimation color={color} />

      <div className="container py-5 position-relative" style={{ zIndex: 1 }}>
        <div className="row align-items-center g-5">
          {/* Left Column - Text */}
          <div className="col-lg-6">
            <h1 className="display-4 fw-bold mb-4">
              <span style={{ color }}>Unlock Your</span>
              <br />
              <span className={headingColor}>Potential</span>
            </h1>

            <p className={`lead mb-4 ${subTextColor}`}>
              Transform your career with personalized learning paths, expert-led
              courses, and AI-powered skill assessments that adapt to your pace.
            </p>

            {/* ✅ CTA Buttons */}
            <div className="d-flex flex-wrap gap-3 mb-5">
              <Button
                size="lg"
                className="px-4 py-2 fw-semibold d-flex align-items-center border-0"
                style={{
                  background: "#fff",
                  borderColor: color,
                  color: '#fff',
                }}
              >
                Start Learning Today <Zap className="ms-2" size={20} />
              </Button>

              <Button
                size="lg"
                className="px-4 py-2 fw-semibold"
                style={{
                  background: theme === "dark" ? "#111" : "#fff",
                  border: `2px solid ${color}`,
                  color: '#fff',
                }}
              >
                Explore Courses
              </Button>
            </div>

            {/* Stats */}
            <div className="row text-center g-3">
              {learningStats.map((stat, i) => (
                <div key={i} className="col-6 col-sm-3">
                  <stat.icon style={{ color }} className="mb-2" size={32} />
                  <h5 className="fw-bold">{stat.value}</h5>
                  <small className={subTextColor}>{stat.label}</small>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Glowing Brain */}
          <div className="col-lg-6 text-center position-relative">
            <div className="position-relative d-inline-block">
              <img
                src={brainLearning}
                alt="Learning Brain"
                className="img-fluid rounded-4 shadow-lg glowing-brain"
                style={{ maxHeight: "400px", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
