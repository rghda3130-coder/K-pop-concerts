import ConcertCard from "./ConcertCard";

function ConcertList({ concerts, user, onDelete }) {
  if (concerts.length === 0) {
    return <p className="empty">No concerts match your search. Try Reset.</p>;
  }

  return (
    <div className="grid">
      {concerts.map((c) => (
        <ConcertCard key={c._id} concert={c} user={user} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default ConcertList;