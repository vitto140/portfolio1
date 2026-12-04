import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const socials = defineCollection({
	loader: file('src/data/socials.json'),
	schema: z.object({
		id: z.string(),
		name: z.string(),
		url: z.url(),
		order: z.number(),
	}),
});

// The groups in display order: the schema checks them and the About page loops over them
export const skillGroups = ['Code', 'Animation and sound', 'Design', 'Tools'];

const skills = defineCollection({
	loader: file('src/data/skills.json'),
	schema: z.object({
		id: z.string(),
		name: z.string(),
		group: z.enum(skillGroups),
		order: z.number(),
	}),
});

const works = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/data/works' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			summary: z.string(),
			year: z.number(),
			role: z.string(),
			stack: z.array(z.string()),
			tags: z.array(z.string()),
			cover: image(),
			coverAlt: z.string(),
			repo: z.url().optional(),
			live: z.url().optional(),
		}),
});

const passions = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/data/passions' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			summary: z.string(),
			cover: image(),
			coverAlt: z.string(),
		}),
});

export const collections = { socials, skills, works, passions };
