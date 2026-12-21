import SideBar from '../SideBar/SideBar.jsx';
import ClothesSection from '../ClothesSection/ClothesSection.jsx';
import './Profile.css';

export default function Profile({ clothingItems, onCardClick, onAddClick }) {
  return (
    <main className="profile">
      <SideBar />
      <ClothesSection
        clothingItems={clothingItems}
        onCardClick={onCardClick}
        onAddClick={onAddClick}
      />
    </main>
  );
}
