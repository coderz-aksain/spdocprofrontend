import React, { useState } from 'react';
import { registerAdmin } from '../../services/api';

const AdminRegistrationPage: React.FC = () => {
  const [password, setPassword] = useState('');
  const [isPasswordCorrect, setIsPasswordCorrect] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    image: null as File | null,
  });
  const [message, setMessage] = useState('');

  const hardcodedPassword = 'sevenprocure'; // Hardcoded password

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === hardcodedPassword) {
      setIsPasswordCorrect(true);
    } else {
      setMessage('Incorrect password');
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.name === 'image') {
      setFormData({ ...formData, image: e.target.files?.[0] || null });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let data: any = formData;
    if (formData.image) {
      const formDataObj = new FormData();
      formDataObj.append('name', formData.name);
      formDataObj.append('email', formData.email);
      formDataObj.append('phone', formData.phone);
      formDataObj.append('password', formData.password);
      formDataObj.append('image', formData.image);
      data = formDataObj;
    }
    try {
      const response = await registerAdmin(data);
      if (response.success) {
        setMessage('Registration successful');
      } else {
        setMessage(response.message || 'Registration failed');
      }
    } catch {
      setMessage('An error occurred');
    }
  };

  if (!isPasswordCorrect) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <form onSubmit={handlePasswordSubmit} className="bg-white p-6 rounded shadow-md">
          <h2 className="text-2xl mb-4">Enter Password</h2>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full p-2 border mb-4"
            required
          />
          <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">
            Submit
          </button>
          {message && <p className="mt-4 text-red-500">{message}</p>}
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleFormSubmit} className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl mb-4">Admin Registration</h2>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleFormChange}
          placeholder="Name"
          className="w-full p-2 border mb-4"
          required
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleFormChange}
          placeholder="Email"
          className="w-full p-2 border mb-4"
          required
        />
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleFormChange}
          placeholder="Phone"
          className="w-full p-2 border mb-4"
          required
        />
        <input
          type="text"
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleFormChange}
          placeholder="Image URL"
          className="w-full p-2 border mb-4"
        />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleFormChange}
          placeholder="Password"
          className="w-full p-2 border mb-4"
          required
        />
        <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">
          Register
        </button>
        {message && <p className="mt-4 text-green-500">{message}</p>}
      </form>
    </div>
  );
};

export default AdminRegistrationPage;