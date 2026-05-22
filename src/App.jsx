import { useState } from 'react';
import './App.css';

const DEFAULT_AVATAR = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=500&q=80";

function App() {
  const [eventData, setEventData] = useState({
    name: "Web Development Bootcamp",
    date: "2026-06-15",
    location: "Tech Hub, Silicon Valley",
    image: DEFAULT_AVATAR,
    time: "10:00",
    organizer: "Tech Learning Team",
    category: "Workshop",
    attendees: "60",
    description: "A practical bootcamp focused on building production-ready web apps with modern tooling."
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    location: "",
    time: "",
    organizer: "",
    category: "",
    attendees: "",
    description: ""
  });
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.date || !formData.location || !formData.time || !formData.organizer || !formData.category || !formData.description) {
      setError("All fields are required.");
      return;
    }
    
    const selectedDate = new Date(formData.date);
    if (isNaN(selectedDate.getTime())) {
      setError("Please enter a valid date.");
      return;
    }

    if (formData.attendees && Number(formData.attendees) < 0) {
      setError("Attendees cannot be a negative number.");
      return;
    }

    setEventData({
      ...formData,
      image: DEFAULT_AVATAR
    });
    setIsModalOpen(false);
    setError("");
  };

  const openModal = () => {
    setFormData({
      name: eventData.name,
      date: eventData.date,
      location: eventData.location,
      time: eventData.time,
      organizer: eventData.organizer,
      category: eventData.category,
      attendees: eventData.attendees,
      description: eventData.description
    });
    setError("");
    setIsModalOpen(true);
  };

  const formatDate = (dateString) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString(undefined, options);
  };

  return (
    <div className="app-container">
      <div className="page-header">
        <h1 className="page-title">Event Invitations</h1>
        <p className="page-subtitle">Create and manage your event invitations with ease</p>
      </div>

      <div className="card">
        <div className="card-header">
          <img src={eventData.image} alt="Event" className="event-image" />
        </div>
        <div className="card-body">
          <h2 className="event-name">{eventData.name}</h2>
          <p className="event-description">{eventData.description}</p>
          <div className="event-badges">
            <span className="event-badge">{eventData.category}</span>
            <span className="event-badge">{eventData.attendees || "0"} Seats</span>
          </div>
          <div className="event-details">
            <p className="event-date">📅 {formatDate(eventData.date)}</p>
            <p className="event-time">⏰ {eventData.time}</p>
            <p className="event-location">📍 {eventData.location}</p>
            <p className="event-organizer">🎯 Hosted by {eventData.organizer}</p>
          </div>
        </div>
      </div>
      
          <button className="btn-primary" onClick={openModal}>Edit Invitation</button>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Add Event Details</h3>
            </div>
            <form onSubmit={handleFormSubmit}>
              {error && <div className="error-message">{error}</div>}
              
              <div className="form-group">
                <label>Event Name</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleInputChange} 
                  placeholder="Enter event name" 
                />
              </div>
              
              <div className="form-group">
                <label>Event Date</label>
                <input 
                  type="date" 
                  name="date" 
                  value={formData.date} 
                  onChange={handleInputChange} 
                />
              </div>
              
              <div className="form-group">
                <label>Event Location</label>
                <input 
                  type="text" 
                  name="location" 
                  value={formData.location} 
                  onChange={handleInputChange} 
                  placeholder="Enter location" 
                />
              </div>
              
              <div className="form-group">
                <label>Event Time</label>
                <input 
                  type="time" 
                  name="time" 
                  value={formData.time} 
                  onChange={handleInputChange} 
                />
              </div>

              <div className="form-group">
                <label>Organizer</label>
                <input 
                  type="text" 
                  name="organizer" 
                  value={formData.organizer} 
                  onChange={handleInputChange} 
                  placeholder="Who is hosting this event?" 
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <input 
                  type="text" 
                  name="category" 
                  value={formData.category} 
                  onChange={handleInputChange} 
                  placeholder="Workshop, Meetup, Webinar..." 
                />
              </div>

              <div className="form-group">
                <label>Number of Attendees</label>
                <input 
                  type="number" 
                  min="0"
                  name="attendees" 
                  value={formData.attendees} 
                  onChange={handleInputChange} 
                  placeholder="Expected attendees" 
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <input 
                  type="text" 
                  name="description" 
                  value={formData.description} 
                  onChange={handleInputChange} 
                  placeholder="Short summary about this event" 
                />
              </div>
              
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Save Event</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
