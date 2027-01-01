import rows from "./projects.json";
import { brandLaunches } from "./brandLaunches";
import { getVisibleProjects, normalizeProject } from "@/lib/projects";

export const existingProjects = getVisibleProjects(rows.map(normalizeProject));
export const visibleProjects = [...brandLaunches.map(({ project }) => project), ...existingProjects];
