export type StackLayer = 'infra' | 'logic' | 'interface';

export interface StackTool {
	name: string;
	/** simple-icons slug (e.g. `Next.js` → `Nextdotjs`) */
	icon: string;
	layer: StackLayer;
}

/**
 * Preferred stack, grouped into orbital layers for the galaxy viz.
 * Innermost ring = foundation (data & infra), outermost = interface.
 */
export const stackTools: StackTool[] = [
	{ name: 'Supabase', icon: 'Supabase', layer: 'infra' },
	{ name: 'Vercel', icon: 'Vercel', layer: 'infra' },
	{ name: 'Heroku', icon: 'Heroku', layer: 'infra' },
	{ name: 'Postgres', icon: 'Postgresql', layer: 'infra' },
	{ name: 'Python', icon: 'Python', layer: 'logic' },
	{ name: 'OpenAI', icon: 'Openai', layer: 'logic' },
	{ name: 'Gemini', icon: 'Googlegemini', layer: 'logic' },
	{ name: 'Claude', icon: 'Claude', layer: 'logic' },
	{ name: 'LangChain', icon: 'Langchain', layer: 'logic' },
	{ name: 'React', icon: 'React', layer: 'interface' },
	{ name: 'Next.js', icon: 'Nextdotjs', layer: 'interface' },
	{ name: 'Astro', icon: 'Astro', layer: 'interface' },
	{ name: 'Tailwind', icon: 'Tailwindcss', layer: 'interface' },
	{ name: 'Flutter', icon: 'Flutter', layer: 'interface' },
	{ name: 'Swift', icon: 'Swift', layer: 'interface' },
	{ name: 'Figma', icon: 'Figma', layer: 'interface' },
];

export interface ProductRecipe {
	label: string;
	/** display names from `stackTools` — a product composes them */
	tools: string[];
}

/** Illustrative combinations: the stack bends to the product. */
export const productRecipes: ProductRecipe[] = [
	{ label: 'This site', tools: ['Astro', 'React', 'Tailwind'] },
	{ label: 'Web app', tools: ['Astro', 'React', 'Heroku', 'Postgres'] },
	{ label: 'Mobile app', tools: ['Flutter', 'Swift', 'Supabase'] },
	{ label: 'AI product', tools: ['OpenAI', 'Gemini', 'Claude', 'LangChain', 'Python', 'Supabase'] },
	{ label: 'MVP', tools: ['Next.js', 'Vercel'] },
];