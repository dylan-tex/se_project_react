import './ItemCard.css';

export default function ItemCard({ card, onCardClick }) {
  return (
    <button
      className="item-card"
      type="button"
      onClick={() => onCardClick(card)}
    >
      <p className="item-card__label">{card.name}</p>
      <img className="item-card__image" src={card.imageUrl} alt={card.name} />
    </button>
  );
}
