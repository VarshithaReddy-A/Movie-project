import { useEffect } from "react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function EditMovie() { 

 const { id } = useParams();

 const navigate = useNavigate();

 const [formData, setFormData] =
   useState({
     name: "",
     country: "",
     image: "",
     description: ""
   });

 useEffect(() => {
   getDestination();
 }, []);

 async function getDestination() {
   const response =
     await api.get(
       `/movies/${id}`
     );

   setFormData(response.data);
 }

 function handleChange(e) {
   setFormData({
     ...formData,
     [e.target.name]: e.target.value
   });
 }

 async function handleSubmit(e) {

   e.preventDefault();

   await api.put(
     `/movies/${id}`,
     formData
   );

   navigate("/destinations");
 }

 return (
   
   <div className="edit-movie-container">
     
    
     <div className="form-card-box">
       <form onSubmit={handleSubmit}>

        
         <input
           type="text"
           name="name"
           placeholder="Enter Movie Title"
           value={formData.name}
           onChange={handleChange}
         />

         
         <input
           type="text"
           name="country"
           placeholder="Enter Streaming Network / Country"
           value={formData.country}
           onChange={handleChange}
         />

         
         <input
           type="text"
           name="image"
           placeholder="Enter Poster Image URL"
           value={formData.image}
           onChange={handleChange}
         />

         
         <textarea
           name="description"
           placeholder="Enter Movie Description..."
           value={formData.description}
           onChange={handleChange}
         />

         
         <button className="submit-btn">
           Update Watchlist
         </button>

         

       </form>
     </div>
   </div>
 );
}

export default EditMovie;