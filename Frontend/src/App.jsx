import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Component/Layout";
import Home from "./Pages/Home";
import Games from "./Pages/Games";
import Chat from "./Pages/Chat";
import CallCaretaker from "./Pages/Callcaretaker";
import Contact from "./Pages/Contact";
import Settings from "./Pages/Settings";
import Profile from "./Pages/Profile";
import GameDetail from "./Pages/Gamedetail";
import NotFound from "./Pages/Notfound";
import { ThemeProvider } from "./Context/ThemeContext";  // ✅ import

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/games" element={<Games />} />
            <Route path="/game/:gameId" element={<GameDetail />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/call" element={<CallCaretaker />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
