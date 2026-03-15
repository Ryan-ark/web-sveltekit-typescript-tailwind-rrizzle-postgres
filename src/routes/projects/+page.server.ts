import type { PageServerLoad } from './$types';

import { projectService } from '$server/features/projects/project.service';

export const load: PageServerLoad = async () => ({
	projects: await projectService.listProjects()
});
