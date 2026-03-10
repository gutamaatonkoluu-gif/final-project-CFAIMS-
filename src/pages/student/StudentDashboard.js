import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Overview from "./sections/Overview";
import MyApplications from "./sections/MyApplications";
import OpportunityDiscovery from "./sections/OpportunityDiscovery";
import ProfileManagement from "./sections/ProfileManagement";
import RecommendationSystem from "./sections/RecommendationSystem";
import NotificationsCenter from "./sections/NotificationsCenter";
import ActivityOverview from "./sections/ActivityOverview";
import Messages from "./sections/Messages";
import "./StudentDashboard.css";

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [profile, setProfile] = useState(null);
  const [opportunities, setOpportunities] = useState([]);
  const [applications, setApplications] = useState([]);
  const [savedOpportunities, setSavedOpportunities] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadUserData();
    fetchProfile();
    fetchOpportunities();
    fetchApplications();
    fetchNotifications();
    fetchSavedOpportunities();
  }, []);

  const loadUserData = () => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  };

  const fetchProfile = async () => {
    try {
      setLoading(true);
      // Mock data for now - replace with real API call
      setProfile({
        fullName: "John Doe",
        email: "john.doe@example.com",
        phone: "+1 (555) 123-4567",
        location: "New York, NY",
        university: "University of Technology",
        major: "Computer Science",
        graduationYear: "2025",
        skills: ["React", "Node.js", "Python", "JavaScript", "MongoDB"],
        bio: "Passionate computer science student with experience in full-stack development.",
        resume: null,
        profileCompleteness: 85,
        avatar: null,
      });
    } catch (err) {
      console.error("Error fetching profile:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchOpportunities = async () => {
    try {
      // Mock data for now
      setOpportunities([
        {
          _id: "1",
          title: "Frontend Developer Intern",
          company: "TechCorp Inc.",
          type: "internship",
          location: "Remote",
          duration: "3 months",
          stipend: 1500,
          requiredSkills: ["React", "JavaScript", "CSS"],
          description: "Join our team as a frontend developer intern...",
          postedDate: "2024-03-01",
          deadline: "2024-04-15",
          status: "active",
        },
        {
          _id: "2",
          title: "Full Stack Developer",
          company: "StartupXYZ",
          type: "freelance",
          location: "New York, NY",
          duration: "6 months",
          stipend: 3000,
          requiredSkills: ["Node.js", "React", "MongoDB"],
          description: "Looking for a talented full-stack developer...",
          postedDate: "2024-03-05",
          deadline: "2024-04-20",
          status: "active",
        },
      ]);
    } catch (err) {
      console.error("Error fetching opportunities:", err);
    }
  };

  const fetchApplications = async () => {
    try {
      // Mock data for now
      setApplications([
        {
          _id: "1",
          opportunity: {
            _id: "1",
            title: "Frontend Developer Intern",
            company: "TechCorp Inc.",
          },
          status: "pending",
          appliedDate: "2024-03-10",
          lastUpdate: "2024-03-10",
        },
        {
          _id: "2",
          opportunity: {
            _id: "2",
            title: "Backend Developer",
            company: "DataFlow Solutions",
          },
          status: "shortlisted",
          appliedDate: "2024-03-08",
          lastUpdate: "2024-03-12",
        },
      ]);
    } catch (err) {
      console.error("Error fetching applications:", err);
    }
  };

  const fetchNotifications = async () => {
    try {
      // Mock data for now
      setNotifications([
        {
          _id: "1",
          type: "application_update",
          title: "Application Status Updated",
          message:
            "Your application for Frontend Developer Intern has been shortlisted!",
          read: false,
          createdAt: "2024-03-12T10:30:00Z",
        },
        {
          _id: "2",
          type: "new_opportunity",
          title: "New Opportunity Match",
          message: "A new opportunity matching your skills has been posted.",
          read: false,
          createdAt: "2024-03-11T15:45:00Z",
        },
        {
          _id: "3",
          type: "message",
          title: "New Message",
          message: "You have a new message from TechCorp Inc.",
          read: true,
          createdAt: "2024-03-10T09:15:00Z",
        },
      ]);
    } catch (err) {
      console.error("Error fetching notifications:", err);
    }
  };

  const fetchSavedOpportunities = async () => {
    try {
      // Mock data for now
      setSavedOpportunities([
        {
          _id: "3",
          title: "UI/UX Designer Intern",
          company: "DesignStudio",
          savedDate: "2024-03-09",
        },
      ]);
    } catch (err) {
      console.error("Error fetching saved opportunities:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const navigationItems = [
    {
      id: "overview",
      label: "Dashboard Overview",
      icon: "🏠",
      category: "main",
    },
    {
      id: "discovery",
      label: "Discover Opportunities",
      icon: "🔍",
      category: "opportunities",
    },
    {
      id: "recommendations",
      label: "Recommendations",
      icon: "⭐",
      category: "opportunities",
    },
    {
      id: "applications",
      label: "My Applications",
      icon: "📄",
      category: "applications",
    },
    {
      id: "activity",
      label: "Activity Overview",
      icon: "📊",
      category: "tracking",
    },
    {
      id: "notifications",
      label: "Notifications",
      icon: "🔔",
      category: "communication",
    },
    {
      id: "messages",
      label: "Messages",
      icon: "💬",
      category: "communication",
    },
    {
      id: "profile",
      label: "Profile Management",
      icon: "👤",
      category: "settings",
    },
  ];

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="student-dashboard">
      {/* Modern Sidebar */}
      <div className="student-sidebar">
        <div className="sidebar-header">
          <div className="logo-section">
            <div className="logo-icon">🎓</div>
            <div className="logo-text">
              <h2>CareerHub</h2>
              <p>Student Portal</p>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`nav-item ${activeTab === item.id ? "active" : ""}`}
              title={item.label}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {item.id === "notifications" && unreadCount > 0 && (
                <span className="notification-badge">{unreadCount}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            <span className="logout-icon">🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="main-content">
        {/* Top Header */}
        <header className="top-header">
          <div className="header-left">
            <h1 className="page-title">
              {navigationItems.find((item) => item.id === activeTab)?.label ||
                "Dashboard"}
            </h1>
            <p className="page-subtitle">
              Welcome back, {profile?.fullName || user?.name || "Student"}!
            </p>
          </div>

          <div className="header-right">
            <div className="notification-center">
              <button
                className="notification-btn"
                onClick={() => setActiveTab("notifications")}
              >
                <span className="notification-icon">🔔</span>
                {unreadCount > 0 && (
                  <span className="notification-count">{unreadCount}</span>
                )}
              </button>
            </div>

            <div className="user-profile">
              <div className="user-avatar">
                {profile?.fullName?.charAt(0) || user?.name?.charAt(0) || "S"}
              </div>
              <div className="user-info">
                <span className="user-name">
                  {profile?.fullName || user?.name || "Student"}
                </span>
                <span className="user-role">Student</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="content-area">
          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner">
                <div className="spinner"></div>
                <p>Loading your dashboard...</p>
              </div>
            </div>
          ) : (
            <>
              {activeTab === "overview" && (
                <Overview
                  profile={profile}
                  applications={applications}
                  opportunities={opportunities}
                  savedOpportunities={savedOpportunities}
                />
              )}
              {activeTab === "discovery" && (
                <OpportunityDiscovery
                  opportunities={opportunities}
                  profile={profile}
                />
              )}
              {activeTab === "recommendations" && (
                <RecommendationSystem
                  profile={profile}
                  opportunities={opportunities}
                />
              )}
              {activeTab === "applications" && (
                <MyApplications
                  applications={applications}
                  opportunities={opportunities}
                  fetchApplications={fetchApplications}
                />
              )}
              {activeTab === "activity" && (
                <ActivityOverview
                  applications={applications}
                  profile={profile}
                  savedOpportunities={savedOpportunities}
                />
              )}
              {activeTab === "notifications" && (
                <NotificationsCenter
                  notifications={notifications}
                  setNotifications={setNotifications}
                />
              )}
              {activeTab === "messages" && <Messages />}
              {activeTab === "profile" && (
                <ProfileManagement profile={profile} setProfile={setProfile} />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;
