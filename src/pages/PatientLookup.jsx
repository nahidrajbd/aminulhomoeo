import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, UserPlus } from 'lucide-react';
import { findPatient, savePatient } from '../lib/storage';

export default function PatientLookup() {
    const [query, setQuery] = useState('');
    const [searchResult, setSearchResult] = useState(null);
    const [isSearched, setIsSearched] = useState(false);
    const navigate = useNavigate();

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query) return;
        try {
            const result = await findPatient(query);
            setSearchResult(result);
            setIsSearched(true);
        } catch (err) { console.error(err); }
    };

    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        address: '',
        age: ''
    });

    const handleNewPatient = async (e) => {
        e.preventDefault();
        try {
            const newPatient = await savePatient(formData);
            if (newPatient && newPatient.id) {
                navigate(`/patient/${newPatient.id}`);
            }
        } catch (err) { console.error(err); }
    };

    return (
        <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="page-header">
                <h1 className="page-title">Patient Lookup</h1>
            </div>

            <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ flex: 1 }}>
                        <div className="input-container" style={{ marginBottom: 0 }}>
                            <input
                                type="text"
                                className="input-field"
                                placeholder="Search by Mobile Number or Name..."
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                autoFocus
                            />
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ padding: '0 1.5rem' }}>
                        <Search size={20} /> Search
                    </button>
                </form>

                {isSearched && searchResult && (
                    <div style={{ marginTop: '2rem', padding: '1.5rem', backgroundColor: 'var(--success-light)', borderRadius: 'var(--radius-lg)' }}>
                        <h3 style={{ color: 'var(--success)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            Patient Found <span className="badge badge-success" style={{ marginLeft: 'auto' }}>{searchResult.id}</span>
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div>
                                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Name</span>
                                <p style={{ fontWeight: 500 }}>{searchResult.name}</p>
                            </div>
                            <div>
                                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Mobile</span>
                                <p style={{ fontWeight: 500 }}>{searchResult.mobile}</p>
                            </div>
                        </div>
                        <button className="btn btn-primary" onClick={() => navigate(`/patient/${searchResult.id}`)}>
                            Open Profile & Prescribe
                        </button>
                    </div>
                )}

                {isSearched && !searchResult && (
                    <div style={{ marginTop: '1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                        <p>No patient found with that details.</p>
                    </div>
                )}
            </div>

            {isSearched && !searchResult && (
                <div className="card animate-fade-in" style={{ padding: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <UserPlus size={24} color="var(--primary)" /> Register New Patient
                    </h2>

                    <form onSubmit={handleNewPatient}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="input-container">
                                <label className="input-label">Full Name</label>
                                <input required type="text" className="input-field" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. John Doe" />
                            </div>
                            <div className="input-container">
                                <label className="input-label">Mobile Number</label>
                                <input required type="text" className="input-field" value={formData.mobile} onChange={e => setFormData({ ...formData, mobile: e.target.value })} placeholder="e.g. 017XXXXXXXX" />
                            </div>
                            <div className="input-container">
                                <label className="input-label">Age</label>
                                <input required type="number" className="input-field" value={formData.age} onChange={e => setFormData({ ...formData, age: e.target.value })} placeholder="e.g. 35" />
                            </div>
                            <div className="input-container">
                                <label className="input-label">Address</label>
                                <input required type="text" className="input-field" value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} placeholder="City, Area" />
                            </div>
                        </div>
                        <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                            <button type="submit" className="btn btn-primary">Save & Prescribe</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
