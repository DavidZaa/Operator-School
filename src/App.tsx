import {
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  Home,
  Library,
  LogOut,
  PanelsTopLeft,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";

import { useAuth } from "@/context/AuthContext";
import { AdminPage } from "@/pages/AdminPage";
import { AuthPage } from "@/pages/AuthPage";
import { CourseLibraryPage } from "@/pages/CourseLibraryPage";
import { CourseWorkspacePage } from "@/pages/CourseWorkspacePage";
import { DocumentationPage } from "@/pages/DocumentationPage";
import { FeedbackPage } from "@/pages/FeedbackPage";
import { LandingPage } from "@/pages/LandingPage";
import { LearnerHomePage } from "@/pages/LearnerHomePage";
import { OnboardingPage } from "@/pages/OnboardingPage";
import { PortfolioPage } from "@/pages/PortfolioPage";
import { ProjectLabPage } from "@/pages/ProjectLabPage";
import { ProjectSubmissionPage } from "@/pages/ProjectSubmissionPage";
import { TeamAdminPage } from "@/pages/TeamAdminPage";

const navItems = [
  { path: "/", label: "Home", icon: Home },
  { path: "/courses", label: "Courses", icon: Library },
  { path: "/course", label: "Learn", icon: BookOpen },
  { path: "/onboarding", label: "Diagnostic", icon: UserRound },
  { path: "/projects", label: "Project Lab", icon: BriefcaseBusiness },
  { path: "/submit", label: "Submit", icon: ShieldCheck },
  { path: "/feedback", label: "Feedback", icon: BarChart3 },
  { path: "/portfolio", label: "Portfolio", icon: PanelsTopLeft },
  { path: "/team", label: "Team", icon: GraduationCap },
  { path: "/admin", label: "Admin", icon: ShieldCheck },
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

  if (user === null) {
    return <AuthPage />;
  }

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
      return <LearnerHomePage />;
    case "/landing":
      return <LandingPage />;
    case "/signup":
      return <AuthPage />;
    case "/onboarding":
      return <OnboardingPage />;
    case "/courses":
      return <CourseLibraryPage />;
    case "/course":
      return <CourseWorkspacePage />;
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
    case "/docs":
      return <DocumentationPage />;
    default:
      return <LearnerHomePage />;
  }
}
