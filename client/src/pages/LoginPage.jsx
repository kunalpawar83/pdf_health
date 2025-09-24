import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const LoginPage = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await api.post('/auth/login', formData);

            localStorage.setItem('token', response.data.token);

            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed.');
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-center mb-6">Log In</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700">Email</label>
                    <input type="email" name="email" onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700">Password</label>
                    <input type="password" name="password" onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
                </div>
                {error && <p className="text-red-500 text-center mb-4">{error}</p>}
                <button type="submit" className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600">Log In</button>
            </form>
        </div>
    );
};

export default LoginPage;