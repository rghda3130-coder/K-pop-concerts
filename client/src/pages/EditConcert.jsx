import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api";

function EditConcert() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [concert, setConcert] = useState({
    artist: "",
    tour: "",
    type: "",
    city: "",
    country: "",
    venue: "",
    date: "",
    price: "",
    description: "",
    image: ""
  });

  const [error, setError] = useState("");

  useEffect(() => {
    async function getConcert() {
      try {
        const data = await api(`/api/concerts/${id}`);

        setConcert({
          ...data,
          image: data.image || "",
          date: data.date.slice(0, 10)
        });
      } catch (err) {
        setError(err.message);
      }
    }

    getConcert();
  }, [id]);

  function handleChange(e) {
    setConcert({
      ...concert,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await api(`/api/concerts/${id}`, {
        method: "PUT",
        body: {
          ...concert,
          price: Number(concert.price)
        }
      });

      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="page">
      <h2>Edit Concert</h2>

      <form className="form concert-form" onSubmit={handleSubmit}>
        <input name="artist" placeholder="Artist" value={concert.artist} onChange={handleChange} required />
        <input name="tour" placeholder="Tour" value={concert.tour} onChange={handleChange} required />
       <select name="type" value={concert.type} onChange={handleChange} required>
  <option value="">Select type</option>
  <option value="Girl Group">Girl Group</option>
  <option value="Boy Group">Boy Group</option>
  <option value="Solo">Solo</option>
</select>
        <input name="city" placeholder="City" value={concert.city} onChange={handleChange} required />
        <input name="country" placeholder="Country" value={concert.country} onChange={handleChange} required />
        <input name="venue" placeholder="Venue" value={concert.venue} onChange={handleChange} required />
        <input name="date" type="date" value={concert.date} onChange={handleChange} required />
        <input name="price" type="number" placeholder="Price" value={concert.price} onChange={handleChange} min="0" required />
        <input name="image" type="url" placeholder="Image URL (optional)"  value={concert.image} onChange={handleChange} />
        <textarea name="description" placeholder="Description" value={concert.description} onChange={handleChange} />

        <button type="submit">Save Changes</button>
      </form>

      {error && <p>{error}</p>}
    </div>
  );
}

export default EditConcert;