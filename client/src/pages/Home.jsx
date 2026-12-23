import { useEffect, useState } from "react";
import { api } from "../api";
import FilterControls from "../components/FilterControls";
import ConcertList from "../components/ConcertList";

function Home() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [sortBy, setSortBy] = useState("id");

  // يجيب الحفلات من السيرفر مرة وحدة لما الصفحة تفتح
  useEffect(() => {
    api("/api/concerts")
      .then(setRecords)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function resetFilters() {
    setSearch("");
    setType("All");
    setSortBy("id");
  }

  const term = search.toLowerCase();
  const sortKey = sortBy === "id" ? "_id" : sortBy; // الترتيب الافتراضي صار حسب _id

  const visible = records
    .filter(
      (c) =>
        c.artist.toLowerCase().includes(term) ||
        c.city.toLowerCase().includes(term)
    )
    .filter((c) => type === "All" || c.type === type)
    .sort((a, b) => (a[sortKey] > b[sortKey] ? 1 : -1));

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
      <button className="btn btn-outline" onClick={resetFilters}>
        Reset
      </button>
      <ConcertList concerts={visible} />
    </div>
  );
}

export default Home;