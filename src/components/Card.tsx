import type { FC } from 'react';
import { cardBg, location, greenArrows } from '@/images';
import Badges from './common/Badges/Badges';
import ViewMoreButton from './common/ViewMoreButton';
import classNames from 'classnames';

type CardProps = {
	featured?: boolean;
};

const Card: FC<CardProps> = ({ featured = false }) => {
	return (
		<div
			className={classNames(
				'bg-cover bg-center p-5',
				featured ? 'pt-4' : 'pt-[46px]'
			)}
			style={{ backgroundImage: `url(${cardBg})` }}
		>
			{featured &&
				<p className='mb-1 text-base font-bold leading-5 uppercase text-green font-rajdhani'>
					Featured
				</p>
			}
			<h3 className='max-w-72 text-lg font-medium text-gray-200'>
				World Futsal Championships 2025
			</h3>
			<div className='flex items-center'>
				<img
					src={location}
					alt='Location'
					className='inline-block w-100'
				/>
				<p className='pl-1 text-sm font-semibold text-gray-400 font-exo'>
					Virginia Beach, VA
				</p>
			</div>
			<Badges />
			<div className='mb-5'>
				<div className="w-full h-px bg-bg-divider" />
				<div className='flex flex-center gap-2'>
					<img
						src={greenArrows}
						alt="Green arrows"
					/>
					<p className='py-5 text-lg font-semibold leading-[14px] text-gray-200 font-rajdhani'>
						Boys U14 / Girls U16
					</p>
				</div>
				<div className="w-full h-px bg-bg-divider" />
			</div>
			<div className='flex items-center gap-6'>
				<p className='text-base font-semibold text-gray-200 font-rajdhani'>
					Dec 17–22, 2025
				</p>
				<ViewMoreButton />
			</div>
		</div>
	)
}
export default Card;