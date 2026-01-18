import type { FC } from 'react';
import type { BadgeType } from '@/types/Badge';
import Badge from './Badge';

type BadgesProps = {
	badges?: BadgeType[];
};

// Initial badges list
const BADGES_LIST: BadgeType[] = [
  { id: 1, name: 'INDOOR' },
  { id: 2, name: 'UPCOMING' },
  { id: 3, name: 'FIFA RULES' },
];

const Badges: FC<BadgesProps> = ({ badges = BADGES_LIST }) => {
	return (
		<div className="flex flex-wrap gap-0.5 mt-[18px] mb-5">
			{badges.map((badge) => (
				<Badge key={badge.id} badge={badge} />
			))}
		</div>
	)
}
export default Badges;