import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify"; // Ensure this is imported

function AddMovie() {
  const navigate = useNavigate(); 
  
  const [formData, setFormData] = useState({
    name: "",
    country: "",
    category: "",
    rating: "",
    image: "",
    description: "",
    teaserUrl: "" 
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSaving(true); 

    fetch("http://localhost:5000/movies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        rating: Number(formData.rating),
        attractions: [] 
      })
    })
    .then((res) => {
      if (res.ok) {
        // 🔥 This is where the successful toast belongs
        toast.success("🚀 Movie added successfully!"); 
        navigate("/destinations"); 
      } else {
        toast.error("❌ Failed to add movie. Server error.");
        setIsSaving(false);
      }
    })
    .catch((err) => {
      console.error("POST Error Matrix Log:", err);
      toast.error("❌ Network error. Could not reach server.");
      setIsSaving(false);
    });
  };

  return (
    <main className="details" style={{ maxWidth: "600px", margin: "40px auto" }}>
      <h2>🎬 Add New Movie</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "20px" }}>
        
        <input type="text" name="name" placeholder="Movie Name" value={formData.name} onChange={handleChange} required style={inputStyle} />
        <input type="text" name="country" placeholder="Platform (e.g., Netflix)" value={formData.country} onChange={handleChange} required style={inputStyle} />
        <input type="text" name="category" placeholder="Genre / Category" value={formData.category} onChange={handleChange} required style={inputStyle} />
        <input type="number" name="rating" placeholder="Rating (0.0 to 5.0)" step="0.1" min="0" max="5" value={formData.rating} onChange={handleChange} required style={inputStyle} />
        <input type="url" name="image" placeholder="Poster Image URL" value={formData.image} onChange={handleChange} required style={inputStyle} />
        <input type="url" name="teaserUrl" placeholder="Trailer URL (YouTube Link)" value={formData.teaserUrl} onChange={handleChange} required style={inputStyle} />
        
        <textarea name="description" placeholder="Movie Story Synopsis Description..." value={formData.description} onChange={handleChange} required style={{ ...inputStyle, height: "100px", resize: "none" }}></textarea>

        <button 
          type="submit" 
          className="explore-btn" 
          disabled={isSaving}
          style={{ 
            border: "none", 
            cursor: isSaving ? "not-allowed" : "pointer", 
            marginTop: "10px",
            opacity: isSaving ? 0.6 : 1 
          }}
        >
          {isSaving ? "Saving... ⏳" : "Save Media Record 💾"}
        </button>
      </form>
    </main>
  );
}

const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid rgba(255, 255, 255, 0.1)",
  background: "#0f172a",
  color: "#f8fafc",
  fontSize: "1rem"
};

export default AddMovie;