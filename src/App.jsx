import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [fleet, setFleet] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [formData, setFormData] = useState({
    passengerName: '',
    pickupLocation: '',
    taxiId: ''
  });

  // 1. Fetch Fleet and Bookings when the page loads
  useEffect(() => {
    fetch('http://localhost:3000/api/fleet')
      .then(res => res.json())
      .then(data => setFleet(data));

    fetch('http://localhost:3000/api/bookings')
      .then(res => res.json())
      .then(data => setBookings(data));
  }, []);

  // 2. Handle Booking Submission
  const handleBooking = async (e) => {
    e.preventDefault();
    const response = await fetch('http://localhost:3000/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    
    if(response.ok) {
      const newBooking = await response.json();
      setBookings([...bookings, newBooking]); // Update UI immediately
      alert("Taxi Booked Successfully!");
    }
  };

  return (
    <div className="App">
      <h1>🚕 Akano Taxi Company</h1>

      {/* SECTION: FLEET SELECTION */}
      <section>
        <h2>Our Fleet</h2>
        <div className="fleet-grid">
          {fleet.map(taxi => (
            <div key={taxi.id} className="card">
              <h3>{taxi.type}</h3>
              <p>Price: #{taxi.pricePerKm}/km</p>
              <button onClick={() => setFormData({...formData, taxiId: taxi.id})}>
                Select this Taxi
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION: BOOKING FORM */}
      <section>
        <h2>Book a Ride</h2>
        <form onSubmit={handleBooking}>
          <input 
            type="text" placeholder="Your Name" 
            onChange={(e) => setFormData({...formData, passengerName: e.target.value})} 
          />
          <input 
            type="text" placeholder="Pickup Location" 
            onChange={(e) => setFormData({...formData, pickupLocation: e.target.value})} 
          />
          <p>Selected Taxi ID: {formData.taxiId}</p>
          <button type="submit">Confirm Booking</button>
        </form>
      </section>

      {/* SECTION: RECENT BOOKINGS */}
      <section>
        <h2>Recent Bookings</h2>
        <ul>
          {bookings.map((b) => (
            <li key={b._id}>
              {b.passengerName} - {b.pickupLocation} (Taxi #{b.taxiId})
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default App
