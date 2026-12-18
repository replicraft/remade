import { getCollection } from "astro:content";
import rss from "@astrojs/rss";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
	const projects = await getCollection("projects");
	const tools = await getCollection("tools");
	const site = context.site ?? new URL("https://remade.wiki");

	const items = [
		...projects.map((project) => ({
			title: project.data.name,
			description: project.data.summary ?? project.data.description ?? "",
			link: `/projects/${project.id}/`,
		})),
		...tools.map((tool) => ({
			title: `${tool.data.name} (Tool)`,
			description: tool.data.summary ?? tool.data.description ?? "",
			link: `/tools/${tool.id}/`,
		})),
	];

	return rss({
		title: "Remade",
		description:
			"Discover independently developed software reimplementations. Everything can be remade.",
		site,
		items,
	});
}
