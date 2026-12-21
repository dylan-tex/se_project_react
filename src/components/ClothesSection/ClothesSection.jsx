import ItemCard from '../ItemCard/ItemCard.jsx';
import './ClothesSection.css';

export default function ClothesSection({
  clothingItems,
  onCardClick,
  onAddClick,
}) {
  return (
    <section className="clothes-section">
      <div className="clothes-section__header">
        <h1 className="clothes-section__title">Your items</h1>
        <button
          className="clothes-section__add-button"
          type="button"
          onClick={onAddClick}
        >
          + Add new
        </button>
      </div>
      <ul className="clothes-section__cards">
        {clothingItems.map((card) => (
          <li key={card._id}>
            <ItemCard card={card} onCardClick={onCardClick} />
          </li>
        ))}
      </ul>
    </section>
  );
}
