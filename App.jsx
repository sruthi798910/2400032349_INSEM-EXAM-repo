import React, { useState } from 'react';

export default function AttendanceTracker() {
  const students = ['Alice', 'Bob', 'Charlie', 'David'];
  const [presentCount, setPresentCount] = useState(0);

  const handleCheckboxChange = (e) => {
    if (e.target.checked) {
      setPresentCount(presentCount + 1);
    } else {
      setPresentCount(presentCount - 1);
    }
  };

  return (
    <div>
      <h2>Attendance Tracker</h2>
      {students.map((student, index) => (
        <div key={index}>
          <label>
            <input type="checkbox" onChange={handleCheckboxChange} /> {student}
          </label>
        </div>
      ))}
      <p>Total Present: {presentCount}</p>
    </div>
  );
}