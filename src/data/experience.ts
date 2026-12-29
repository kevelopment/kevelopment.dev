export interface ExperienceEntry {
	role: string;
	company: string;
	period: string;
	current?: boolean;
	/** optional lead-in sentence before the bullets */
	intro?: string;
	/** free-form paragraphs (freelance entry) */
	paragraphs?: string[];
	bullets?: string[];
	thesis?: string;
}

// newest first: current role on top, origin at the bottom
export const experience: ExperienceEntry[] = [
	{
		role: 'Freelance Software Developer',
		company: 'Kevelopment — Software Development & Consulting',
		period: '03/2021 — Present',
		current: true,
		paragraphs: [
			'As a freelance software engineer, I ship complete products — from mobile to frontend to backend.',
			'Fast, AI-assisted development paired with a designer’s quality bar — every papercut fixed.',
		],
	},
	{
		role: 'IT Consultant',
		company: 'Lufthansa Industry Solutions TS GmbH',
		period: '12/2019 — 12/2020',
		intro: 'Full-stack JavaScript developer and consultant for Volkswagen AG — global-scale applications:',
		bullets: [
			'Agile 3D real-time rendering project modernizing the media-on-demand solution of the Online-Car-Configurator',
			'Automated end-to-end tests for the established frontends',
		],
	},
	{
		role: 'Application Developer',
		company: 'meetingmasters.de e.K.',
		period: '04/2018 — 11/2019',
		intro: 'Full-stack Java developer, driving these systems:',
		bullets: ['moreEvent — participant management system', 'moreDirect — hotel booking engine'],
	},
	{
		role: 'Student — B.Sc. Computer Science',
		company: 'Trier University of Applied Sciences',
		period: '04/2014 — 10/2017',
		intro: 'B.Sc. majors:',
		bullets: [
			'Development of distributed and parallel systems',
			'Mobile app development',
			'IT Security',
			'Machine Learning (TensorFlow, Convolutional Neural Networks)',
		],
		thesis: 'Thesis: Modernization of a web application for the administration and visualization of hotel data',
	},
];
