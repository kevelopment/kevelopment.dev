import type { ImageMetadata } from 'astro';

import astroImg from '../assets/images/projects/kevelopment.png';
import doggoImg from '../assets/images/projects/doggo.png';
import dokucoachImg from '../assets/images/projects/dokucoach.png';
import hitcapImg from '../assets/images/projects/hitcap.png';
import moredirectImg from '../assets/images/projects/moredirect.png';
import moreeventImg from '../assets/images/projects/moreevent.png';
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
		name: 'moreEvent',
		client: 'meetingmasters.de e.K.',
		homepage: 'https://www.meetingmasters.de/teilnehmermanagement-moreevent',
		image: moreeventImg,
		alt: 'moreEvent application',
		stack: ['Spring', 'Hibernate', 'Postgresql', 'Apachetomcat'],
	},
	{
		name: 'moreDirect',
		client: 'meetingmasters.de e.K.',
		homepage: 'https://direct.meetingmasters.de/direct/r/LocationSearch.action',
		image: moredirectImg,
		alt: 'moreDirect application',
		stack: ['Spring', 'Postgresql', 'Apachetomcat'],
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