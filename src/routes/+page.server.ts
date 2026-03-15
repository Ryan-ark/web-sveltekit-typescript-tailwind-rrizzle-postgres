import type { PageServerLoad } from './$types';

import { projectService } from '$server/features/projects/project.service';

export const load: PageServerLoad = async () => {
	const [summary, projects] = await Promise.all([
		projectService.getProjectSummary(),
		projectService.listProjects()
	]);

	return {
		summary,
		recentProjects: projects.slice(0, 3)
	};
};
