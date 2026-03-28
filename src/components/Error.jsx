import React from 'react'

function Error({ message }) {
  return (
    <div className="error-container">
      <p>⚠️ something went wrong: {message || "Unknown Error"}</p>
    </div>
  )
}

// THIS IS THE MISSING PIECE:
export default Error