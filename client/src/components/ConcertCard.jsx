function ConcertCard({ concert }) {
  const dateText = new Date(concert.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article className="card">
      <div className="card-img">
        {concert.image && (
          <img
            src={concert.image}
            alt={concert.artist}
            onError={(e) => (e.target.style.display = "none")}
          />
        )}
        <span className="badge">{concert.type}</span>
      </div>
      <div className="card-body">
        <h3>{concert.artist}</h3>
        <p className="tour">{concert.tour}</p>
        <p>{concert.city}, {concert.country}</p>
        <p>{concert.venue}</p>
        <p>{dateText}</p>
        <p className="price">${concert.price}</p>
      </div>
    </article>
  );
}

export default ConcertCard;