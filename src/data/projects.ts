import type { ImageMetadata } from 'astro';

import astroImg from '../assets/images/projects/kevelopment.png';
import doggoImg from '../assets/images/projects/doggo.png';
import dokucoachImg from '../assets/images/projects/dokucoach.png';
import hitcapImg from '../assets/images/projects/hitcap.png';
import porscheFinderImg from '../assets/images/projects/porsche-finder.png';
import sellYourPorscheImg from '../assets/images/projects/sell-your-porsche.png';

export interface Project {
	name: string;
	client: string;
	homepage?: string;
	image: ImageMetadata;
	alt: string;
	/** simple-icons slugs */
	stack: string[];
}

/** simple-icons slug → display name for stack chips */
export const stackLabels: Record<string, string> = {
	Astro: 'Astro',
	Awsamplify: 'AWS Amplify',
	Amazondynamodb: 'DynamoDB',
	Amazonwebservice: 'AWS',
	Heroku: 'Heroku',
	Mongodb: 'MongoDB',
	Mui: 'MUI',
	Nestjs: 'NestJS',
	Nextdotjs: 'Next.js',
	Postgresql: 'PostgreSQL',
	Riotgames: 'Riot Games',
	React: 'React',
	Spring: 'Spring',
	Tailwindcss: 'Tailwind',
	Vercel: 'Vercel',
};

export const projects: Project[] = [
	{
		name: 'Porsche Purchasing Platform',
		client: 'Porsche Digital GmbH',
		homepage: 'https://sell.porsche.com',
		image: sellYourPorscheImg,
		alt: 'Landing page of Sell your Porsche',
		stack: ['React', 'Nestjs', 'Mongodb', 'Vercel'],
	},
	{
		name: 'Porsche Finder',
		client: 'Porsche Digital GmbH',
		homepage: 'https://finder.porsche.com',
		image: porscheFinderImg,
		alt: 'Landing page of the Porsche Finder platform',
		stack: ['React', 'Spring', 'Postgresql', 'Amazonwebservice'],
	},
	{
		name: 'DokuCoach',
		client: 'DokuCoach GmbH',
		homepage: 'https://www.doku-coach.de',
		image: dokucoachImg,
		alt: 'DokuCoach application',
		stack: ['React', 'Nestjs', 'Postgresql', 'Heroku'],
	},
	{
		name: 'Hitcap.gg',
		client: 'Hitcap eSports GmbH',
		image: hitcapImg,
		alt: 'Hitcap application',
		stack: ['React', 'Awsamplify', 'Amazondynamodb', 'Amazonwebservice', 'Riotgames'],
	},
	{
		name: 'Dog License Trainer',
		client: 'Kevelopment',
		homepage: 'https://doggo.kevelopment.dev',
		image: doggoImg,
		alt: 'Dog License Trainer website',
		stack: ['Nextdotjs', 'Mui', 'Vercel'],
	},
	{
		name: 'Portfolio Website',
		client: 'Kevelopment',
		homepage: 'https://www.kevelopment.dev',
		image: astroImg,
		alt: 'Kevelopment portfolio website',
		stack: ['Astro', 'Tailwindcss'],
	},
];