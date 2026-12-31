import rows from "./projects.json";
import { getVisibleProjects, normalizeProject } from "@/lib/projects";

export const visibleProjects = getVisibleProjects(rows.map(normalizeProject));
