import type { APIRoute } from "astro";
import { getPublishedProjects } from "@/lib/projects";

// Old project URLs open the matching entry on the start page.
export const GET: APIRoute = async ({ params, redirect }) => {
  const slug = params.slug ?? "";
  const projects = await getPublishedProjects();
  const target = projects.some((project) => project.id === slug)
    ? `/#projekt-${encodeURIComponent(slug)}`
    : "/#projekte";
  return redirect(target, 301);
};
