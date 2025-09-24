import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const DashboardPage = () => {
    const [sessionId, setSessionId] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [downloadUrl, setDownloadUrl] = useState('');
    const navigate = useNavigate();

    const handleGenerateReport = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setDownloadUrl('');

        try {
            const response = await api.post('/reports/generate', { session_id: sessionId });
            setMessage(response.data.message);
            setDownloadUrl(response.data.downloadUrl);
        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to generate report.');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <div className="max-w-xl mx-auto text-center">
            <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-bold">Dashboard</h2>
                <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600"
                >
                    Logout
                </button>
            </div>

            <div className="p-6 bg-white rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4">Generate New Report</h3>
                <form onSubmit={handleGenerateReport}>
                    <input
                        type="text"
                        id="sessionId"
                        value={sessionId}
                        onChange={(e) => setSessionId(e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg mb-4"
                        placeholder="e.g., session_001"
                        required
                    />
                    <button
                        type="submit"
                        className="w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 disabled:bg-gray-400"
                        disabled={loading}
                    >
                        {loading ? 'Generating...' : 'Generate Report'}
                    </button>
                </form>

                {message && (
                    <div className="mt-4 text-center">
                        <p className="text-green-600 bg-green-100 p-3 rounded-lg">{message}</p>

                        {downloadUrl && (
                            <a
                                href={`http://localhost:5000${downloadUrl}`}
                                download
                                className="mt-4 inline-block w-full bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600"
                            >
                                Download Report
                            </a>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default DashboardPage;