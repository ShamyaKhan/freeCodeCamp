import { useState } from "react";

function RSVPForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [attendees, setAttendees] = useState(1);
  const [diet, setDiet] = useState("");
  const [guests, setGuests] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h1>Event RSVP Form</h1>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label htmlFor="num_attendees">Number of Attendees</label>
        <input
          type="number"
          id="num_attendees"
          value={attendees}
          onChange={(e) => setAttendees(e.target.value)}
          required
          min={1}
        />
        <label htmlFor="dietary_preference">Dietary Preference</label>
        <input
          type="text"
          id="dietary_preference"
          value={diet}
          onChange={(e) => setDiet(e.target.value)}
        />
        <label htmlFor="guests">Bringing additional guests?</label>
        <input
          type="checkbox"
          id="guests"
          checked={guests}
          onChange={(e) => setGuests(e.target.checked)}
        />
        <button type="submit">Submit RSVP</button>
      </form>
      {submitted && (
        <div>
          <h2>RSVP Submitted!</h2>
          <p>Name: {name}</p>
          <p>Email: {email}</p>
          <p>Number of Attendees: {attendees}</p>
          <p>Dietary Preference: {diet || ""}</p>
          <p>Bringing additional guests? {guests ? "Yes" : "No"}</p>
        </div>
      )}
    </div>
  );
}

export default RSVPForm;
