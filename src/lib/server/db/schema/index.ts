import { relations } from 'drizzle-orm';

import { projects } from './project';
import { tasks } from './task';

export * from './project';
export * from './task';

export const projectRelations = relations(projects, ({ many }) => ({
	tasks: many(tasks)
}));

export const taskRelations = relations(tasks, ({ one }) => ({
	project: one(projects, {
		fields: [tasks.projectId],
		references: [projects.id]
	})
}));
