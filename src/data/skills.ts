export interface SkillCategory {
	label: string;
	/** simple-icons slugs; empty for soft-skill categories */
	icons?: string[];
}

export const skillCategories: SkillCategory[] = [
	{
		label: 'State of the Art Frontend Development',
		icons: ['React', 'Nextdotjs', 'Storybook', 'Gatsby'],
	},
	{
		label: 'Clean-Code Backend Development',
		icons: ['Nestjs', 'Spring', 'Prisma', 'Postgresql', 'Mongodb'],
	},
	{
		label: 'Cloud Development',
		icons: ['Amazonwebservice', 'Heroku', 'Vercel'],
	},
	{
		label: 'Modern Technologies',
		icons: ['Git', 'Github', 'Figma', 'Docker', 'Graphql', 'Jira'],
	},
	{
		label: 'Commonly Used Languages',
		icons: ['Typescript', 'Nodedotjs', 'Java'],
	},
	{
		label: 'Integrative End-2-End Testing',
		icons: ['Playwright', 'Cypress', 'Jest', 'Selenium'],
	},
	{ label: 'Experienced Team Player' },
	{ label: 'Agile Mindset: Kanban, Scrum & SAFe' },
];