import { useState, useEffect } from "react";
import { api } from "../api";
import FilterControls from "../components/FilterControls";
import ConcertList from "../components/ConcertList";
import { useAuth } from "../context/AuthContext";

function Home() {
  const { user } = useAuth();
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [sortBy, setSortBy] = useState("artist");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function handleDelete(id) {
  if (!window.confirm("Are you sure you want to delete this concert?")) {
    return;
  }

  try {
    await api(`/api/concerts/${id}`, {
      method: "DELETE"
    });

    setRecords(records.filter((c) => c._id !== id));
  } catch (err) {
    setError(err.message);
  }
}

  useEffect(() => {
    api("/api/concerts")
    .then((data) => {
  console.log(data);
  setRecords(data);
  setLoading(false);
})
      .catch(() => {
        setError("Error loading concerts");
        setLoading(false);
      });
  }, []);

  const visible = records
    .filter((c) =>
      (c.artist + " " + c.city).toLowerCase().includes(search.toLowerCase())
    )
    .filter((c) => type === "All" || c.type === type)
    .sort((a, b) => (a[sortBy] > b[sortBy] ? 1 : -1));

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

      {loading && <p>Loading concerts...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && <ConcertList concerts={visible} />}

      {!loading && !error && (
  <ConcertList
    concerts={visible}
    user={user}
    onDelete={handleDelete}
  />
)}
    </div>
  );
}

export default Home;