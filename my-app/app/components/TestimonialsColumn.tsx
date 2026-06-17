'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { testimonialData } from './placementData';

const TestimonialAvatar = ({ name, domain }: { name: string; domain: string }) => {
	const clientId = process.env.NEXT_PUBLIC_BRANDFETCH_CLIENT_ID || '1idb7pAWITR-MVG6I_t';
	const brandfetchUrl = `https://cdn.brandfetch.io/domain/${domain}?c=${clientId}`;
	const [hasError, setHasError] = useState(false);

	const getInitials = (text: string) => {
		const clean = text.replace(/[^a-zA-Z0-9\s]/g, '').trim();
		const words = clean.split(/\s+/);
		if (words.length >= 2 && words[0]?.[0] && words[1]?.[0]) {
			return (words[0][0] + words[1][0]).toUpperCase();
		}
		return clean.substring(0, 2).toUpperCase();
	};

	return (
		<div className="relative h-10 w-10 flex-shrink-0 rounded-full bg-white p-1 border border-blue-100 overflow-hidden flex items-center justify-center shadow-sm">
			{!hasError ? (
				<Image
					width={40}
					height={40}
					src={brandfetchUrl}
					alt={name}
					className="h-full w-full object-contain"
					onError={() => setHasError(true)}
					unoptimized={true}
				/>
			) : (
				<span className="text-blue-600 font-bold text-xs select-none">
					{getInitials(name)}
				</span>
			)}
		</div>
	);
};

export const TestimonialsColumn = (props: {
	className?: string;
	duration?: number;
	direction?: 'up' | 'down';
}) => {
	const testimonials = testimonialData.map((item) => ({
		text: item.text,
		domain: item.domain,
		name: item.name,
		role: 'Company Partner',
	}));

	const direction = props.direction === 'down' ? 1 : -1;

	return (
		<div className={props.className}>
			<motion.div
				animate={{
					translateY: direction === 1 ? '0%' : '-50%',
				}}
				initial={{
					translateY: direction === 1 ? '-50%' : '0%',
				}}
				transition={{
					duration: props.duration || 20,
					repeat: Infinity,
					ease: 'linear',
					repeatType: 'loop',
				}}
				className="flex flex-col gap-6 pb-6"
			>
				{[...new Array(2).fill(0)].map((_, index) => (
					<React.Fragment key={index}>
						{testimonials.map(({ text, domain, name, role }, i) => (
							<div
								className="p-6 rounded-2xl border border-blue-200 bg-white/80 backdrop-blur-sm shadow-[0_10px_30px_rgba(59,130,246,0.12)] hover:shadow-[0_15px_40px_rgba(59,130,246,0.18)] transition-shadow duration-300 max-w-xs w-full"
								key={i}
							>
								<p className="text-gray-700 text-sm leading-relaxed font-medium mb-5">
									&quot;{text}&quot;
								</p>
								<div className="flex items-center gap-3">
									<TestimonialAvatar name={name} domain={domain} />
									<div className="flex flex-col">
										<div className="font-semibold text-gray-900 text-sm tracking-tight leading-4">
											{name}
										</div>
										<div className="leading-4 opacity-60 tracking-tight text-xs">
											{role}
										</div>
									</div>
								</div>
							</div>
						))}
					</React.Fragment>
				))}
			</motion.div>
		</div>
	);
};
