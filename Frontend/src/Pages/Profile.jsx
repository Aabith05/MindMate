import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Badge, ProgressBar, Tabs, Tab, Button } from "react-bootstrap";
import { 
  Trophy,
  Target,
  TrendingUp,
  Brain,
  Heart,
  Users,
  Puzzle,
  Clock,
  Award
} from "lucide-react";
import { useTheme } from "../Context/ThemeContext";

const achievements = [
  { id: 1, title: "Memory Master", description: "Completed 10 memory games", icon: Brain, earned: true, date: "2024-01-15" },
  { id: 2, title: "Social Butterfly", description: "Participated in 5 group chats", icon: Users, earned: true, date: "2024-01-20" },
  { id: 3, title: "Problem Solver", description: "Solved 25 logic puzzles", icon: Puzzle, earned: false, progress: 60 },
  { id: 4, title: "Streak Keeper", description: "7-day activity streak", icon: Target, earned: true, date: "2024-01-25" },
  { id: 5, title: "Helping Hand", description: "Helped 3 peers in chat", icon: Heart, earned: false, progress: 33 },
  { id: 6, title: "Speed Thinker", description: "Complete games under time limit", icon: Clock, earned: false, progress: 80 }
];

const skills = [
  { name: "Memory", level: 7, maxLevel: 10, progress: 70 },
  { name: "Focus", level: 5, maxLevel: 10, progress: 50 },
  { name: "Problem Solving", level: 6, maxLevel: 10, progress: 60 },
  { name: "Social Skills", level: 8, maxLevel: 10, progress: 80 },
];

const recentActivity = [
  { id: 1, type: "game", title: "Completed Memory Palace", time: "2 hours ago", points: 150 },
  { id: 2, type: "chat", title: "Joined Support Group discussion", time: "5 hours ago", points: 50 },
  { id: 3, type: "achievement", title: "Earned 'Streak Keeper' badge", time: "1 day ago", points: 200 },
  { id: 4, type: "game", title: "Played Focus Forest", time: "2 days ago", points: 100 },
  { id: 5, type: "caretaker", title: "Video call with Dr. Sarah", time: "3 days ago", points: 0 },
];

const Profile = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const { color } = useTheme();

  // ✅ Profile state (loaded from Settings/localStorage)
  const [profile, setProfile] = useState({ name: "", photo: "" });
  useEffect(() => {
    const saved = localStorage.getItem("profile");
    if (saved) setProfile(JSON.parse(saved));
  }, []);

  // Accent color
  const colorMap = {
    blue: "#3b82f6",
    purple: "#8b5cf6",
    green: "#22c55e",
    yellow: "#eab308",
    red: "#ef4444",
    orange: "#f97316",
  };
  const accent = colorMap[color] || "#3b82f6";

  const totalPoints = 2450;
  const nextLevelPoints = 3000;
  const currentLevelProgress = (totalPoints / nextLevelPoints) * 100;

  return (
    <Container fluid className="py-5 min-vh-100">
      {/* Profile Header */}
      <Card className="mb-4 shadow-sm">
        <Card.Body>
          <Row className="align-items-center">
            <Col md={4} className="d-flex align-items-center">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt="Profile"
                  className="rounded-circle"
                  style={{ width: 80, height: 80, objectFit: "cover" }}
                />
              ) : (
                <div
                  className="rounded-circle text-white d-flex align-items-center justify-content-center"
                  style={{
                    width: 80,
                    height: 80,
                    fontSize: "2rem",
                    background: accent,
                  }}
                >
                  {profile.name ? profile.name[0] : "?"}
                </div>
              )}
              <div className="ms-3">
                <h3>{profile.name || "Unnamed User"}</h3>
                <p className="text-muted">Member since January 2024</p>
                <Badge style={{ background: accent }}>Level 8</Badge>
                <Badge bg="success" className="ms-2">Active</Badge>
              </div>
            </Col>

            <Col md={4} className="text-center">
              <h4 style={{ color: accent }}>{totalPoints}</h4>
              <p className="text-muted">Total Points</p>
            </Col>
            <Col md={2} className="text-center">
              <h4 style={{ color: accent }}>12</h4>
              <p className="text-muted">Games Completed</p>
            </Col>
            <Col md={2} className="text-center">
              <h4 style={{ color: accent }}>4</h4>
              <p className="text-muted">Achievements</p>
            </Col>
          </Row>

          {/* Progress bar */}
          <Row className="mt-4">
            <Col>
              <div className="d-flex justify-content-between">
                <span>Progress to Level 9</span>
                <span>{totalPoints}/{nextLevelPoints} points</span>
              </div>
              <ProgressBar
                now={currentLevelProgress}
                className="mt-2"
                style={{ backgroundColor: "#e9ecef" }}
              >
                <div
                  className="progress-bar"
                  style={{
                    width: `${currentLevelProgress}%`,
                    background: accent,
                  }}
                />
              </ProgressBar>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Tabs */}
      <Tabs
        activeKey={activeTab}
        onSelect={(k) => setActiveTab(k || "overview")}
        className="mb-3"
        justify
      >
        {[
          { key: "overview", label: "Overview" },
          { key: "achievements", label: "Achievements" },
          { key: "skills", label: "Skills" },
          { key: "activity", label: "Activity" },
        ].map((tab) => (
          <Tab
            key={tab.key}
            eventKey={tab.key}
            title={
              <span
                style={{
                  color: activeTab === tab.key ? accent : "#6c757d",
                  fontWeight: activeTab === tab.key ? "600" : "400",
                  transition: "color 0.3s ease",
                }}
              >
                {tab.label}
              </span>
            }
          />
        ))}
      </Tabs>

      
{/* Overview */}
      {activeTab === "overview" && (
        <Row>
          <Col md={6}>
            <Card className="mb-4">
              <Card.Header>
                <Trophy size={18} className="me-2" style={{ color: accent }} /> Recent Achievements
              </Card.Header>
              <Card.Body>
                {achievements.filter(a => a.earned).slice(0, 3).map(a => (
                  <div key={a.id} className="d-flex align-items-center mb-3">
                    <a.icon className="me-3" style={{ color: accent }} />
                    <div>
                      <h6>{a.title}</h6>
                      <p className="text-muted small">{a.description}</p>
                    </div>
                    <Badge bg="secondary" className="ms-auto">{a.date}</Badge>
                  </div>
                ))}
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="mb-4">
              <Card.Header>
                <TrendingUp size={18} className="me-2" style={{ color: accent }} /> Skill Development
              </Card.Header>
              <Card.Body>
                {skills.map(skill => (
                  <div key={skill.name} className="mb-3">
                    <div className="d-flex justify-content-between">
                      <span>{skill.name}</span>
                      <small>Level {skill.level}/{skill.maxLevel}</small>
                    </div>
                    <ProgressBar
                      now={skill.progress}
                      style={{ backgroundColor: "#e9ecef" }}
                    >
                      <div
                        className="progress-bar"
                        style={{
                          width: `${skill.progress}%`,
                          background: accent,
                        }}
                      />
                    </ProgressBar>
                  </div>
                ))}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      {/* Achievements */}
      {activeTab === "achievements" && (
        <Row>
          {achievements.map(a => (
            <Col md={4} key={a.id}>
              <Card className={`mb-4 ${a.earned ? "border-success" : "opacity-50"}`}>
                <Card.Body className="text-center">
                  <a.icon size={32} style={{ color: a.earned ? accent : "#aaa" }} />
                  <h6 className="mt-3">{a.title}</h6>
                  <p className="small text-muted">{a.description}</p>
                  {a.earned ? (
                    <Badge style={{ background: accent }}>
                      <Award size={14} className="me-1" /> Earned
                    </Badge>
                  ) : (
                    <>
                      <ProgressBar
                        now={a.progress}
                        className="mb-2"
                        style={{ backgroundColor: "#e9ecef" }}
                      >
                        <div
                          className="progress-bar"
                          style={{
                            width: `${a.progress}%`,
                            background: accent,
                          }}
                        />
                      </ProgressBar>
                      <Badge bg="secondary">{a.progress}% Complete</Badge>
                    </>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {/* Skills */}
      {activeTab === "skills" && (
        <Row>
          {skills.map(skill => (
            <Col md={6} key={skill.name}>
              <Card className="mb-4">
                <Card.Body>
                  <h5>{skill.name}</h5>
                  <p>Level {skill.level} of {skill.maxLevel}</p>
                  <ProgressBar
                    now={skill.progress}
                    className="mb-3"
                    style={{ backgroundColor: "#e9ecef" }}
                  >
                    <div
                      className="progress-bar"
                      style={{
                        width: `${skill.progress}%`,
                        background: accent,
                      }}
                    />
                  </ProgressBar>
                  <Button
                    variant="outline-primary"
                    className="w-100"
                    style={{
                      color: accent,
                      borderColor: accent,
                    }}
                  >
                    Practice {skill.name}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {/* Activity */}
      {activeTab === "activity" && (
        <Card>
          <Card.Body>
            {recentActivity.map(a => (
              <div key={a.id} className="d-flex align-items-center mb-3">
                {a.type === "game" && <Brain className="me-3" style={{ color: accent }} />}
                {a.type === "chat" && <Users className="me-3" style={{ color: accent }} />}
                {a.type === "achievement" && <Trophy className="me-3" style={{ color: accent }} />}
                {a.type === "caretaker" && <Heart className="me-3 text-danger" />}
                <div>
                  <h6>{a.title}</h6>
                  <p className="small text-muted">{a.time}</p>
                </div>
                {a.points > 0 && (
                  <Badge style={{ background: accent }} className="ms-auto">
                    +{a.points} pts
                  </Badge>
                )}
              </div>
            ))}
          </Card.Body>
        </Card>
      )}
    </Container>
  );
};

export default Profile;
