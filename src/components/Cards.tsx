import Card from './Card';

const CARDS_COUNT = 6; // For example
const FEATURED_INDEX = 1; // second card is featured, for test

const Cards = () => {
	return (
		<div className='flex flex-wrap justify-center gap-5 p-5'>
			{Array.from({ length: CARDS_COUNT }).map((_, index) => (
				<Card
					key={index}
					featured={index === FEATURED_INDEX}
				/>
			))}
		</div>
	);
};
export default Cards;