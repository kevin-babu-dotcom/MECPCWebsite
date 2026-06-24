export type Logo = {
	id: number;
	name: string;
	src: string;
};

export type Testimonial = {
	id: number;
	name: string;
	src: string;
	text: string;
	domain: string;
};

export type WheelLogo = Logo;

export type PlacementWheelDomain = {
	id: number;
	name: string;
	color: string;
	accent: string;
	description: string;
	logos: WheelLogo[];
};

export const logos: Logo[] = [
	{ id: 1, name: 'NVIDIA', src: '/logos/Asset_2.png' },
	{ id: 2, name: 'NVIDIA', src: '/logos/Asset_2.png' },
	{ id: 3, name: 'NVIDIA', src: '/logos/Asset_2.png' },
	{ id: 4, name: 'NVIDIA', src: '/logos/Asset_2.png' },
	{ id: 5, name: 'NVIDIA', src: '/logos/Asset_2.png' },
	{ id: 6, name: 'NVIDIA', src: '/logos/Asset_2.png' },
	{ id: 7, name: 'NVIDIA', src: '/logos/Asset_2.png' },
	{ id: 8, name: 'NVIDIA', src: '/logos/Asset_2.png' },
];

export const testimonialData: Testimonial[] = [
	{ id: 1, name: 'Bosch', src: '/logos/Asset_2.png', domain: 'bosch.com', text: 'Delighted to see the knowledge level of many students' },
	{ id: 2, name: 'Deloitte', src: '/logos/Asset_2.png', domain: 'deloitte.com', text: 'MEC is a real delight to come year after year. Your talent is promising.' },
	{ id: 3, name: 'NVIDIA', src: '/logos/Asset_2.png', domain: 'nvidia.com', text: 'Really great. You guys go the extra mile. Appreciate it.' },
	{ id: 4, name: 'Cadence', src: '/logos/Asset_2.png', domain: 'cadence.com', text: 'Students are open and inquisitive which shows that the institution has done a good job on this front.' },
	{ id: 5, name: 'Yahoo', src: '/logos/Asset_2.png', domain: 'yahoo.com', text: 'Awesome' },
	{ id: 6, name: 'Ericsson', src: '/logos/Asset_2.png', domain: 'ericsson.com', text: 'Unique students for best skills for networked society. Ericsson would LOVE MEC to be a part of it..' },
	{ id: 7, name: 'Philips', src: '/logos/Asset_2.png', domain: 'philips.com', text: 'Just amazing. This is by far the best campus interview experience I had. It was very difficult to reject as everybody is good. We had a tough is time.' },
];

