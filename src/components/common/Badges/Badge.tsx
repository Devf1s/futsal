import type { BadgeType } from '@/types/Badge';
import type { FC } from 'react';

type BadgeProps = {
	badge: BadgeType;
}

const Badge: FC<BadgeProps> = ({ badge }) => {
	return (
		<div className='bg-bg-badge py-1.5 px-3'>
			<p className='text-sm font-semibold leading-none uppercase tracking-[0.01em] text-gray-light font-chakra'>
				{badge.name}
			</p>
		</div>
	)
}
export default Badge;