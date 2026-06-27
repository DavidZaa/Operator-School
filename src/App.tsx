import {
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  Home,
  LayoutDashboard,
  Library,
  LogOut,
  PanelsTopLeft,
  ShieldCheck,
  Sparkles,
  UserRound,
  WalletCards,
} from "lucide-react";
import { useEffect, useState } from "react";

import { useAuth } from "@/context/AuthContext";
import { AdminPage } from "@/pages/AdminPage";
import { AuthPage } from "@/pages/AuthPage";
import { CourseLibraryPage } from "@/pages/CourseLibraryPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { DocumentationPage } from "@/pages/DocumentationPage";
import { FeedbackPage } from "@/pages/FeedbackPage";
import { LandingPage } from "@/pages/LandingPage";
import { LessonPage } from "@/pages/LessonPage";
import { OnboardingPage } from "@/pages/OnboardingPage";
import { PortfolioPage } from "@/pages/PortfolioPage";
import { PricingPage } from "@/pages/PricingPage";
import { ProjectLabPage } from "@/pages/ProjectLabPage";
import { ProjectSubmissionPage } from "@/pages/ProjectSubmissionPage";
import { TeamAdminPage } from "@/pages/TeamAdminPage";
import { YCSummaryPage } from "@/pages/YCSummaryPage";

const navItems = [
  { path: "/", label: "Home", icon: Home },
  { path: "/pricing", label: "Pricing", icon: WalletCards },
  { path: "/signup", label: "Auth", icon: UserRound },
  { path: "/onboarding", label: "Diagnostic", icon: Sparkles },
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/courses", label: "Courses", icon: Library },
  { path: "/lesson", label: "Lesson", icon: BookOpen },
  { path: "/projects", label: "Project Lab", icon: BriefcaseBusiness },
  { path: "/submit", label: "Submit", icon: ShieldCheck },
  { path: "/feedback", label: "Feedback", icon: BarChart3 },
  { path: "/portfolio", label: "Portfolio", icon: PanelsTopLeft },
  { path: "/team", label: "Team", icon: GraduationCap },
  { path: "/admin", label: "Admin", icon: ShieldCheck },
  { path: "/yc", label: "YC", icon: Sparkles },
  { path: "/docs", label: "Docs", icon: BookOpen },
] as const;

export function App() {
  const { user, logout } = useAuth();
  const [path, setPath] = useState(getCurrentPath());

  useEffect(() => {
    const handleHashChange = () => setPath(getCurrentPath());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#/">
          <span className="brand-mark">AO</span>
          <span>
            <strong>AI Operator</strong>
            <small>School</small>
          </span>
        </a>
        <nav className="nav-list" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = path === item.path;
            return (
              <a className={active ? "nav-item active" : "nav-item"} href={`#${item.path}`} key={item.path}>
                <Icon size={17} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
        <div className="sidebar-footer">
          <div className="mini-profile">
            <span>{user?.name ?? "Guest"}</span>
            <small>{user?.plan ?? "not signed in"}</small>
          </div>
          <button className="icon-button" onClick={logout} title="Log out" type="button">
            <LogOut size={17} />
          </button>
        </div>
      </aside>
      <main className="main-panel">{renderRoute(path)}</main>
    </div>
  );
}

function getCurrentPath() {
  return window.location.hash.replace("#", "") || "/";
}

function renderRoute(path: string) {
  switch (path) {
    case "/":
      return <LandingPage />;
    case "/pricing":
      return <PricingPage />;
    case "/signup":
      return <AuthPage />;
    case "/onboarding":
      return <OnboardingPage />;
    case "/dashboard":
      return <DashboardPage />;
    case "/courses":
      return <CourseLibraryPage />;
    case "/lesson":
      return <LessonPage />;
    case "/projects":
      return <ProjectLabPage />;
    case "/submit":
      return <ProjectSubmissionPage />;
    case "/feedback":
      return <FeedbackPage />;
    case "/portfolio":
      return <PortfolioPage />;
    case "/team":
      return <TeamAdminPage />;
    case "/admin":
      return <AdminPage />;
    case "/yc":
      return <YCSummaryPage />;
    case "/docs":
      return <DocumentationPage />;
    default:
      return <DashboardPage />;
  }
}
