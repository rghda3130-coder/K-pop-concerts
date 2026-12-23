import ConcertCard from "./ConcertCard";

function ConcertList({ concerts }) {
  if (concerts.length === 0) {
    return <p className="empty">No concerts match your search. Try Reset.</p>;
  }

  return (
    <div className="grid">
      {concerts.map((c) => (
        <ConcertCard key={c._id} concert={c} />
      ))}
    </div>
  );
}

export default ConcertList;