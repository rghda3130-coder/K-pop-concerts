import { useEffect, useState } from "react";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";
import FilterControls from "../components/FilterControls";
import ConcertList from "../components/ConcertList";

function Home() {
  const { user } = useAuth();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [sortBy, setSortBy] = useState("artist");

  // يجيب الحفلات من السيرفر مرة وحدة
  useEffect(() => {
    api("/api/concerts")
      .then(setRecords)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this concert?")) {
      return;
    }
    setActionError("");
    try {
      await api(`/api/concerts/${id}`, { method: "DELETE" });
      setRecords(records.filter((c) => c._id !== id));
    } catch (err) {
      setActionError(err.message);
    }
  }

  const term = search.toLowerCase();
  const sortKey = sortBy === "id" ? "_id" : sortBy;

  const visible = records
    .filter(
      (c) =>
        c.artist.toLowerCase().includes(term) ||
        c.city.toLowerCase().includes(term)
    )
    .filter((c) => type === "All" || c.type === type)
    .sort((a, b) => {
      const x = a[sortKey];
      const y = b[sortKey];
      if (typeof x === "string") return x.localeCompare(y);
      return x > y ? 1 : x < y ? -1 : 0;
    });

  if (loading) {
    return (
      <div className="page">
        <p className="empty">Loading concerts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <p className="error">Could not load concerts: {error}</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Upcoming Concerts</h2>
      <FilterControls
        search={search}
        setSearch={setSearch}
        type={type}
        setType={setType}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
      {actionError && <p className="error">{actionError}</p>}
      <ConcertList concerts={visible} user={user} onDelete={handleDelete} />
    </div>
  );
}

export default Home;