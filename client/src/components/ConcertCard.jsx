import { useNavigate } from "react-router-dom";
import concertsData from "../data/concerts";

function ConcertCard({ concert, user, onDelete }) {
  const navigate = useNavigate();

  // الصورة من الداتابيس، وإلا من الملف القديم حسب اسم الفنان
  const fallback = concertsData.find((item) => item.artist === concert.artist);
  const imagePath = concert.image || (fallback ? `/images/${fallback.id}.jpg` : null);

  const dateText = new Date(concert.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const isOwner = user && (user.id === concert.owner || user._id === concert.owner);

  return (
    <article className="card">
      <div className="card-img">
        {imagePath && (
          <img
            src={imagePath}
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
        {isOwner && (
          <div className="card-actions">
            <button
              className="btn btn-outline"
              onClick={() => navigate(`/edit-concert/${concert._id}`)}
            >
              Edit
            </button>
            <button
              className="btn btn-outline"
              onClick={() => onDelete(concert._id)}
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

export default ConcertCard;