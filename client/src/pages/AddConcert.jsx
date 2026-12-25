import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";

function AddConcert() {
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

  function handleChange(e) {
    setConcert({
      ...concert,
      [e.target.name]: e.target.value
    });
  }

   async function handleSubmit(e) {
    e.preventDefault();

    try {
      const body = { ...concert, price: Number(concert.price) };
      if (!body.image) delete body.image;

      await api("/api/concerts", { method: "POST", body });

      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="page">
      <h2>Add Concert</h2>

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
<input
  name="image"
  type="url"
  placeholder="Image URL (optional)"
  value={concert.image}
  onChange={handleChange}
/>
        <textarea name="description" placeholder="Description" value={concert.description} onChange={handleChange} />

        <button type="submit">Add Concert</button>
      </form>

      {error && <p>{error}</p>}
    </div>
  );
}

export default AddConcert;