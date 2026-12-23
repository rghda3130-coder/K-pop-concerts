import concertsData from "../data/concerts";

function ConcertCard({ concert, user, onDelete }) {
  const image = concertsData.find(
    (item) => item.artist === concert.artist
  );
  const imagePath = concert.image || `/images/${image?.id}.jpg`;

  return (
    <article className="card">
      <div className="card-img">
        <img
          src={imagePath}
          alt={concert.artist}
          onError={(e) => (e.target.style.display = "none")}
        />
        <span className="badge">{concert.type}</span>
      </div>

      <div className="card-body">
        <h3>{concert.artist}</h3>
        <p className="tour">{concert.tour}</p>
        <p>{concert.city}, {concert.country}</p>
        <p>{concert.venue}</p>
        <p>{concert.date}</p>
        <p className="price">${concert.price}</p>
        {user && user.id === concert.owner && (
  <button
    className="btn btn-outline"
    onClick={() => onDelete(concert._id)}
  >
    Delete
  </button>
)}
      </div>
    </article>
  );
}

export default ConcertCard;