import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../utils/api";
import Overview from "./sections/Overview";
import ManagePosts from "./sections/ManagePosts";
import ApplicationsReview from "./sections/ApplicationsReview";
import FeedbackRatings from "./sections/FeedbackRatings";
import Messages from "./sections/Messages";
import ProfileSettings from "./sections/ProfileSettings";
import Analytics from "./sections/Analytics";
import TaskManagement from "./sections/TaskManagement";
import SubmissionReview from "./sections/SubmissionReview";
import "./RecruiterDashboard.css";

const RecruiterDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [opportunities, setOpportunities] = useState([]);
  const [applications, setApplications] = useState([]);
  const [selectedOpp, setSelectedOpp] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchOpportunities();
    fetchNotifications();
    loadUserData();
  }, []);

  const loadUserData = () => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  };

  const fetchOpportunities = async () => {
    try {
      const res = await api.get("/opportunities/my/posts");
      setOpportunities(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchApplications = async (oppId) => {
    try {
      const res = await api.get(`/applications/opportunity/${oppId}`);
      setApplications(res.data.data);
      setSelectedOpp(oppId);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchNotifications = async () => {
    try {
      // Mock notifications for now
      setNotifications([
        { id: 1, message: "New application received", unread: true },
        { id: 2, message: "Task submission pending review", unread: true },
        { id: 3, message: "Student completed internship", unread: false },
      ]);
    } catch (err) {
      console.error(err);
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
      icon: "📊",
      category: "main",
    },
    {
      id: "opportunities",
      label: "Opportunity Management",
      icon: "💼",
      category: "opportunities",
    },
    {
      id: "posts",
      label: "Manage Posts",
      icon: "📝",
      category: "opportunities",
    },
    {
      id: "applications",
      label: "Applications Review",
      icon: "👥",
      category: "applications",
    },
    { id: "tasks", label: "Task Management", icon: "✅", category: "tasks" },
    {
      id: "submissions",
      label: "Submission Review",
      icon: "📋",
      category: "tasks",
    },
    {
      id: "messages",
      label: "Communication Center",
      icon: "💬",
      category: "communication",
    },
    {
      id: "feedback",
      label: "Evaluation & Rating",
      icon: "⭐",
      category: "evaluation",
    },
    {
      id: "analytics",
      label: "Analytics & Reports",
      icon: "📈",
      category: "analytics",
    },
    {
      id: "profile",
      label: "Organization Profile",
      icon: "🏢",
      category: "settings",
    },
  ];

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="recruiter-dashboard">
      {/* Modern Sidebar */}
      <div className="recruiter-sidebar">
        <div className="sidebar-header">
          <div className="logo-section">
            <div className="logo-icon">🎯</div>
            <div className="logo-text">
              <h2>CareerHub</h2>
              <p>Recruiter Portal</p>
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
              {item.id === "messages" && unreadCount > 0 && (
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
              Welcome back, {user?.name || "Recruiter"}
            </p>
          </div>

          <div className="header-right">
            <div className="notification-center">
              <button className="notification-btn">
                <span className="notification-icon">🔔</span>
                {unreadCount > 0 && (
                  <span className="notification-count">{unreadCount}</span>
                )}
              </button>
            </div>

            <div className="user-profile">
              <div className="user-avatar">{user?.name?.charAt(0) || "R"}</div>
              <div className="user-info">
                <span className="user-name">{user?.name || "Recruiter"}</span>
                <span className="user-role">Recruiter</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="content-area">
          {activeTab === "overview" && (
            <Overview
              opportunities={opportunities}
              applications={applications}
            />
          )}
          {activeTab === "opportunities" && (
            <ManagePosts
              opportunities={opportunities}
              fetchOpportunities={fetchOpportunities}
              fetchApplications={fetchApplications}
            />
          )}
          {activeTab === "posts" && (
            <ManagePosts
              opportunities={opportunities}
              fetchOpportunities={fetchOpportunities}
              fetchApplications={fetchApplications}
            />
          )}
          {activeTab === "applications" && (
            <ApplicationsReview
              applications={applications}
              selectedOpp={selectedOpp}
              fetchApplications={fetchApplications}
            />
          )}
          {activeTab === "tasks" && <TaskManagement />}
          {activeTab === "submissions" && <SubmissionReview />}
          {activeTab === "feedback" && <FeedbackRatings />}
          {activeTab === "messages" && <Messages />}
          {activeTab === "analytics" && (
            <Analytics
              opportunities={opportunities}
              applications={applications}
            />
          )}
          {activeTab === "profile" && <ProfileSettings />}
        </main>
      </div>
    </div>
  );
};

export default RecruiterDashboard;
