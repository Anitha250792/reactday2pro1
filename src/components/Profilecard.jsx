import React from 'react';
import './ProfileCard.css';


// Default export as required.
export default function ProfileCard({ name = 'Ani', age = 25, location = 'Chennai, India' }) {
// Inline styles (demonstrates inline styling requirement)
const inline = {
name: { fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' },
ageBadge: {
padding: '0.25rem 0.5rem',
borderRadius: '9999px',
backgroundColor: '#eef2ff',
display: 'inline-block',
fontSize: '0.85rem'
}
};


return (
<article className="profile-card" aria-label={`${name} profile card`}>
<img
className="avatar"
// simple placeholder avatar service — replace with your image if you want
src={`https://i.pravatar.cc/150?u=${encodeURIComponent(name)}`}
alt={`${name} avatar`}
/>


<div className="profile-info">
<div style={inline.name}>{name}</div>
<div className="muted" style={inline.ageBadge}>Age: {age}</div>
<div className="location">📍 {location}</div>
</div>
</article>
);
}