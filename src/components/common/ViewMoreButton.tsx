import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { arrowBtn, cutCorner } from '@/images';

type ViewMoreButtonProps = {
	href?: string;
};

const ViewMoreButton: FC<ViewMoreButtonProps> = ({ href = '#' }) => {
	return (
		<Link
			to={href}
			className='
				relative
				inline-flex justify-center items-center gap-2.5
				px-3
				bg-gray-200
				overflow-hidden
				transition-opacity
				hover:bg-green
			'
		>
			<p className='text-lg font-bold uppercase text-black font-rajdhani'>
				View more details
			</p>
			<img
				src={arrowBtn}
				alt='View More'
				className='pb-[1px]'
			/>
			
			{/* Cut Corner for button */}
			<img
				src={cutCorner}
				alt=''
				aria-hidden
				className='
					absolute 
					top-0 
					right-0 
					pointer-events-none 
					translate-x-[1px] 
					-translate-y-[1px]
				'
			/>
		</Link>
	);
};
export default ViewMoreButton;