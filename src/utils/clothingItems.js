import tshirt from '../assets/images/tshirt.png';
import shorts from '../assets/images/shorts.png';
import cap from '../assets/images/cap.png';
import sneakers from '../assets/images/sneakers.png';

const S3 =
  'https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/wtwr-project';

// Items from the lesson's default content. Four use the artwork exported from Figma.
const defaultClothingItems = [
  { _id: 1, name: 'Boot', weather: 'cold', link: `${S3}/Boot.png` },
  { _id: 2, name: 'Cap', weather: 'hot', link: cap },
  { _id: 3, name: 'Coat', weather: 'cold', link: `${S3}/Coat.png` },
  { _id: 4, name: 'Dress', weather: 'hot', link: `${S3}/Dress.png` },
  { _id: 5, name: 'Hoodie', weather: 'cold', link: `${S3}/Hoodie.png` },
  { _id: 6, name: 'Jacket', weather: 'cold', link: `${S3}/Jacket.png` },
  { _id: 7, name: 'Jeans', weather: 'warm', link: `${S3}/Jeans.png` },
  { _id: 8, name: 'Loafers', weather: 'warm', link: `${S3}/Loafers.png` },
  { _id: 9, name: 'Sandals', weather: 'hot', link: `${S3}/Sandals.png` },
  { _id: 10, name: 'Scarf', weather: 'cold', link: `${S3}/Scarf.png` },
  { _id: 11, name: 'Shorts', weather: 'hot', link: shorts },
  { _id: 12, name: 'Skirt', weather: 'hot', link: `${S3}/Skirt.png` },
  { _id: 13, name: 'Sneakers', weather: 'warm', link: sneakers },
  { _id: 14, name: 'Sunglasses', weather: 'hot', link: `${S3}/Sunglasses.png` },
  {
    _id: 15,
    name: 'Sweatshirt',
    weather: 'warm',
    link: `${S3}/Sweatshirt.png`,
  },
  { _id: 16, name: 'T-Shirt', weather: 'hot', link: tshirt },
];

export default defaultClothingItems;
