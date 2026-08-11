'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

type BGVariantType = 'dots' | 'diagonal-stripes' | 'grid' | 'horizontal-lines' | 'vertical-lines' | 'checkerboard';
type BGMaskType =
	| 'fade-center'
	| 'fade-edges'
	| 'fade-top'
	| 'fade-bottom'
	| 'fade-left'
	| 'fade-right'
	| 'fade-x'
	| 'fade-y'
	| 'none';

type BGPatternProps = React.ComponentProps<'div'> & {
	variant?: BGVariantType;
	mask?: BGMaskType;
	size?: number;
	fill?: string;
	showGlow?: boolean;
};

const maskClasses: Record<BGMaskType, string> = {
	'fade-edges': '[mask-image:radial-gradient(ellipse_at_center,var(--background),transparent)]',
	'fade-center': '[mask-image:radial-gradient(ellipse_at_center,transparent_0%,transparent_55%,var(--background)_90%,transparent)]',
	'fade-top': '[mask-image:linear-gradient(to_bottom,transparent,var(--background))]',
	'fade-bottom': '[mask-image:linear-gradient(to_bottom,var(--background),transparent)]',
	'fade-left': '[mask-image:linear-gradient(to_right,transparent,var(--background))]',
	'fade-right': '[mask-image:linear-gradient(to_right,var(--background),transparent)]',
	'fade-x': '[mask-image:linear-gradient(to_right,transparent,var(--background),transparent)]',
	'fade-y': '[mask-image:linear-gradient(to_bottom,transparent,var(--background),transparent)]',
	none: '',
};

function geBgImage(variant: BGVariantType, fill: string, size: number) {
	switch (variant) {
		case 'dots':
			return `radial-gradient(${fill} 1px, transparent 1px)`;
		case 'grid':
			return `linear-gradient(to right, ${fill} 2px, transparent 2px), linear-gradient(to bottom, ${fill} 2px, transparent 2px)`;
		case 'diagonal-stripes': 
			return `repeating-linear-gradient(45deg, ${fill}, ${fill} 1px, transparent 1px, transparent ${size}px)`;
		case 'horizontal-lines':
			return `linear-gradient(to bottom, ${fill} 1px, transparent 1px)`;
		case 'vertical-lines':
			return `linear-gradient(to right, ${fill} 1px, transparent 1px)`;
		case 'checkerboard':
			return `linear-gradient(45deg, ${fill} 25%, transparent 25%), linear-gradient(-45deg, ${fill} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${fill} 75%), linear-gradient(-45deg, transparent 75%, ${fill} 75%)`;
		default:
			return undefined;
	}
}

const BGPattern = ({
	variant = 'grid',
	mask = 'fade-center',
	size = 48,
	fill = '#e5e7eb',
	showGlow = true,
	className,
	style,
	...props
}: BGPatternProps) => {
	const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
	const bgSize = `${size}px ${size}px`;
	const backgroundImage = geBgImage(variant, fill, size);

	useEffect(() => {
		const handleMouseMove = (e: MouseEvent) => {
			setMousePosition({ x: e.clientX, y: e.clientY });
		};

		window.addEventListener('mousemove', handleMouseMove);
		return () => window.removeEventListener('mousemove', handleMouseMove);
	}, []);

	return (
		<>
			{/* Grid Pattern */}
			<div
				className={cn('pointer-events-none fixed inset-0 z-0 size-full', maskClasses[mask], className)}
				style={{
					backgroundImage,
					backgroundSize: bgSize,
					...style,
				}}
				{...props}
			/>
			
			{/* Blue Radial Shadow/Hue Overlay - Follows Mouse */}
			{/* {showGlow && (
				<div
					className="pointer-events-none fixed inset-0 z-0 size-full"
					style={{
						background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(25, 95, 255, 0.25) 0%, rgba(25, 95, 255, 0.05) 16%, transparent 70%)`,
					}}
				/>
			)} */}
		</>
	);
};

BGPattern.displayName = 'BGPattern';
export { BGPattern };
