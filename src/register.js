import React, { useState } from 'react';
import axios from 'axios';

function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Backend (Port 5000) se connection
      const res = await axios.post('http://localhost:5000/api/students/register', formData);
      alert(res.data.message);
    } catch (err) {
      alert("Error: Data send nahi hua");
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Student Registration</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" onChange={(e) => setFormData({...formData, name: e.target.value})} /><br/><br/>
        <input type="email" placeholder="Email" onChange={(e) => setFormData({...formData, email: e.target.value})} /><br/><br/>
        <input type="password" placeholder="Password" onChange={(e) => setFormData({...formData, password: e.target.value})} /><br/><br/>
        <button type="submit">Register Now</button>
      </form>
    </div>
  );
}

export default Register;