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

export const experience: ExperienceEntry[] = [
	{
		role: 'Freelance Software Developer',
		company: 'Kevelopment — Software Development & Consulting',
		period: '03/2021 — Present',
		current: true,
		paragraphs: [
			'As a results-driven freelance software and web developer, I transform digital landscapes with cutting-edge frontend solutions. With deep expertise in modern frameworks, I craft seamless, engaging user experiences that resonate with today’s design principles.',
			'My unique value proposition: I navigate frontend and backend realms alike. On the frontend, I harness React to build dynamic, responsive interfaces — backed by rigorous testing methodologies, including end-to-end and visual regression testing, to keep applications durable and performant. On the backend, I leverage NestJS and Spring Boot with state-of-the-art database foundations, empowering me to architect and maintain scalable infrastructures.',
			'With a proven track record of successful projects, I bring experience and innovation to every client engagement. Elevate your digital presence with a freelance developer who excels in user-interface design while seamlessly managing application scalability — let’s bring your vision to life, one line of code at a time.',
		],
	},
	{
		role: 'IT Consultant',
		company: 'Lufthansa Industry Solutions TS GmbH',
		period: '12/2019 — 12/2020',
		intro: 'Full-stack JavaScript developer and consultant for customer Volkswagen AG, participating in the development of global-scale applications:',
		bullets: [
			'Part of the agile 3D real-time rendering project modernizing the media-on-demand solution of the Online-Car-Configurator',
			'Transition of professional requirements into technical requirements and their subsequent implementation',
			'Quality assurance of requirements through cloud-environment testing and deployments',
			'Support with the introduction of automated end-to-end tests for the established frontends',
		],
	},
	{
		role: 'Application Developer',
		company: 'meetingmasters.de e.K.',
		period: '04/2018 — 11/2019',
		intro: 'Full-stack Java developer, driving the development of the following systems:',
		bullets: ['moreEvent — participant management system', 'moreDirect — hotel booking engine'],
	},
	{
		role: 'Student — B.Sc. Computer Science',
		company: 'Trier University of Applied Sciences',
		period: '04/2014 — 10/2017',
		intro: 'Acquired the academic degree Bachelor of Science with majors in:',
		bullets: [
			'Development of distributed and parallel systems',
			'Mobile app development',
			'IT Security',
			'Machine Learning (TensorFlow, Convolutional Neural Networks)',
		],
		thesis: 'Thesis: Modernization of a web application for the administration and visualization of hotel data',
	},
];