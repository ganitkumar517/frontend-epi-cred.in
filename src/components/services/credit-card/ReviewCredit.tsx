import Review from '../common/Review';
import Review1 from '../../../../public/services/review1.svg';
import Review2 from '../../../../public/services/review2.svg';

const cardsData = [
  {
    id: 1,
    description: 'Epicred helped me find the best forex card...',
    profilePic: Review1,
    name: 'Vishal Sharma',
    designation: 'Studying in the UK',
  },
  {
    id: 2,
    description: 'I got my forex card through Epicred...',
    profilePic: Review2,
    name: 'Ravi Kumar',
    designation: 'Studying in Australia',
  },
  // more data...
];

export default function ReviewCredit() {
  return <Review cardsData={cardsData} />;
}
