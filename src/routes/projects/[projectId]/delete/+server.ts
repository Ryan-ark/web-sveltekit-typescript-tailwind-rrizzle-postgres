import { redirect } from '@sveltejs/kit';

import type { RequestHandler } from './$types';

import { projectService } from '$server/features/projects/project.service';

export const POST: RequestHandler = async ({ params }) => {
	await projectService.deleteProject(params.projectId);
	throw redirect(303, '/projects');
};
