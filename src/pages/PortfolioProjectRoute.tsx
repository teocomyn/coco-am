import { Navigate, useParams } from "react-router-dom";
import { PORTFOLIO_PROJECTS_BY_SLUG } from "@/data/portfolio-projects";
import { ProjectDetailPage } from "./ProjectDetailPage";

export function PortfolioProjectRoute() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? PORTFOLIO_PROJECTS_BY_SLUG[slug] : undefined;

  if (!project) {
    return <Navigate to="/#portefeuille" replace />;
  }

  return <ProjectDetailPage project={project} />;
}

export default PortfolioProjectRoute;
