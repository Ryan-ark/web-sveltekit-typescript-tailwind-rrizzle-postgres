import 'dotenv/config';

import { closeDbConnections } from '../src/lib/server/db/client';
import { projectRepository } from '../src/lib/server/features/projects/project.repository';
import { projectService } from '../src/lib/server/features/projects/project.service';
import { taskService } from '../src/lib/server/features/tasks/task.service';

async function seed() {
	const existingProjects = await projectRepository.findAll();

	if (existingProjects.length > 0) {
		console.info('Seed skipped: database already contains projects.');
		return;
	}

	const websiteRevamp = await projectService.createProject({
		name: 'Website Revamp',
		description:
			'Refresh the public marketing site, tighten performance budgets, and ship a clearer conversion funnel.',
		status: 'active'
	});

	const onboardingOps = await projectService.createProject({
		name: 'Customer Onboarding Ops',
		description:
			'Codify onboarding checklists and training assets so service delivery is consistent across new clients.',
		status: 'paused'
	});

	await taskService.createTask({
		projectId: websiteRevamp.id,
		title: 'Finalize new information architecture',
		details: 'Confirm page hierarchy and CTA placement with the product team.'
	});

	await taskService.createTask({
		projectId: websiteRevamp.id,
		title: 'Prepare launch QA checklist',
		details: 'Cover responsive behavior, forms, and analytics validation.'
	});

	await taskService.createTask({
		projectId: onboardingOps.id,
		title: 'Draft customer kickoff template',
		details:
			'Turn the recurring onboarding meeting flow into a reusable template.'
	});

	console.info('Seed completed successfully.');
}

seed()
	.catch((error) => {
		console.error('Seed failed.', error);
		process.exitCode = 1;
	})
	.finally(async () => {
		await closeDbConnections();
	});
