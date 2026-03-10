import React, { useState, useEffect } from "react";
import AdminSidebar from "./components/AdminSidebar";
import AdminHeader from "./components/AdminHeader";
import UserManagement from "./sections/UserManagement";
import OpportunityManagement from "./sections/OpportunityManagement";
import TaskOversight from "./sections/TaskOversight";
import Analytics from "./sections/Analytics";
import NotificationControl from "./sections/NotificationControl";
import QualityControl from "./sections/QualityControl";
import SystemSettings from "./sections/SystemSettings";
import AdminActivity from "./sections/AdminActivity";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [adminData, setAdminData] = useState({
    totalStudents: 0,
    totalRecruiters: 0,
    totalOpportunities: 0,
    pendingApprovals: 0,
    systemAlerts: 0,
  });

  useEffect(() => {
    // Load admin dashboard data
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    try {
      // Mock data - replace with actual API calls
      setAdminData({
        totalStudents: 1247,
        totalRecruiters: 89,
        totalOpportunities: 156,
        pendingApprovals: 23,
        systemAlerts: 5,
      });
    } catch (error) {
      console.error("Error loading admin data:", error);
    }
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case "overview":
        return <AdminOverview data={adminData} />;
      case "user-management":
        return <UserManagement />;
      case "opportunity-management":
        return <OpportunityManagement />;
      case "task-oversight":
        return <TaskOversight />;
      case "analytics":
        return <Analytics />;
      case "notifications":
        return <NotificationControl />;
      case "quality-control":
        return <QualityControl />;
      case "system-settings":
        return <SystemSettings />;
      case "admin-activity":
        return <AdminActivity />;
      default:
        return <AdminOverview data={adminData} />;
    }
  };

  return (
    <div className="admin-dashboard">
      <AdminSidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />
      <div
        className={`admin-main-content ${
          sidebarCollapsed ? "sidebar-collapsed" : ""
        }`}
      >
        <AdminHeader
          adminData={adminData}
          onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        <div className="admin-content">{renderActiveSection()}</div>
      </div>
    </div>
  );
};

// Admin Overview Component
const AdminOverview = ({ data }) => {
  const quickStats = [
    {
      title: "Total Students",
      value: data.totalStudents.toLocaleString(),
      icon: "👥",
      color: "blue",
      trend: "+12%",
      subtitle: "Active users",
    },
    {
      title: "Total Recruiters",
      value: data.totalRecruiters.toLocaleString(),
      icon: "🏢",
      color: "green",
      trend: "+8%",
      subtitle: "Verified organizations",
    },
    {
      title: "Opportunities",
      value: data.totalOpportunities.toLocaleString(),
      icon: "💼",
      color: "purple",
      trend: "+15%",
      subtitle: "Active postings",
    },
    {
      title: "Pending Approvals",
      value: data.pendingApprovals.toLocaleString(),
      icon: "⏳",
      color: "orange",
      trend: "-5%",
      subtitle: "Require attention",
    },
  ];

  return (
    <div className="admin-overview">
      <div className="overview-header">
        <h1>Platform Overview</h1>
        <p>Monitor and manage your internship & freelance platform</p>
      </div>

      {/* Quick Stats */}
      <div className="quick-stats-grid">
        {quickStats.map((stat, index) => (
          <div key={index} className={`stat-card ${stat.color}`}>
            <div className="stat-header">
              <div className="stat-icon">{stat.icon}</div>
              <div
                className={`stat-trend ${
                  stat.trend.startsWith("+") ? "positive" : "negative"
                }`}
              >
                {stat.trend}
              </div>
            </div>
            <div className="stat-content">
              <h3 className="stat-value">{stat.value}</h3>
              <p className="stat-title">{stat.title}</p>
              <p className="stat-subtitle">{stat.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity & System Status */}
      <div className="overview-grid">
        <div className="overview-card">
          <div className="card-header">
            <h3>Recent Platform Activity</h3>
            <button className="view-all-btn">View All</button>
          </div>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon new-user">👤</div>
              <div className="activity-content">
                <p>
                  New student registration: <strong>Sarah Johnson</strong>
                </p>
                <span className="activity-time">2 minutes ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon opportunity">💼</div>
              <div className="activity-content">
                <p>
                  New opportunity posted by <strong>TechCorp Inc.</strong>
                </p>
                <span className="activity-time">15 minutes ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon approval">✅</div>
              <div className="activity-content">
                <p>
                  Recruiter account approved: <strong>StartupXYZ</strong>
                </p>
                <span className="activity-time">1 hour ago</span>
              </div>
            </div>
          </div>
        </div>

        <div className="overview-card">
          <div className="card-header">
            <h3>System Health</h3>
            <div className="health-status online">Online</div>
          </div>
          <div className="system-metrics">
            <div className="metric-item">
              <span className="metric-label">Server Uptime</span>
              <span className="metric-value">99.9%</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Response Time</span>
              <span className="metric-value">245ms</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Active Sessions</span>
              <span className="metric-value">1,234</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Database Load</span>
              <span className="metric-value">67%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
