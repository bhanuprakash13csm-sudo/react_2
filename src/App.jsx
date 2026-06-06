import React, { useState } from 'react';

// ==========================================
// 1. CHILD COMPONENT (Receives data via Props)
// ==========================================
function UserGreeting(props) {
  return <h2>Welcome back, {props.username}!</h2>;
}

// ==========================================
// 2. MAIN PARENT COMPONENT (Holds the State)
// ==========================================
function App() {
  // This is your STATE (the app's memory)
  const [likes, setLikes] = useState(0);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>React Assessment</h1>
      
      {/* Using the Child Component and passing a PROP called "username" */}
      <UserGreeting username="Alex" />

      {/* Using State to update the screen when a user clicks */}
      <p>Total Likes: {likes}</p>
      <button onClick={() => setLikes(likes + 1)}>
        Like this App
      </button>
    </div>
  );
}

export default App;
