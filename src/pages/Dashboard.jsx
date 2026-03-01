import React, { useState, useEffect } from 'react';
import { getStats, getPatients } from '../lib/storage';
import { Link, useNavigate } from 'react-router-dom';
import { Users, FileText, Plus, Bell } from 'lucide-react';
import { format } from 'date-fns';

export default function Dashboard() {
    const [stats, setStats] = useState({ totalPatients: 0, totalPrescriptions: 0, recentPatients: [] });
    const navigate = useNavigate();

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await getStats();
                setStats(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Welcome Dr. Aminul Islam</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Here is your clinic overview</p>
                </div>
                <button className="btn btn-primary" onClick={() => navigate('/search')}>
                    <Plus size={18} /> New Patient / Visit
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    <div style={{ padding: '1rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', borderRadius: 'var(--radius-lg)' }}>
                        <Users size={32} />
                    </div>
                    <div>
                        <h3 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>{stats.totalPatients}</h3>
                        <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Total Patients</span>
                    </div>
                </div>

                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    <div style={{ padding: '1rem', backgroundColor: 'var(--success-light)', color: 'var(--success)', borderRadius: 'var(--radius-lg)' }}>
                        <FileText size={32} />
                    </div>
                    <div>
                        <h3 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>{stats.totalPrescriptions}</h3>
                        <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Prescriptions</span>
                    </div>
                </div>
            </div>

            <div className="card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.25rem' }}>Recent Patients</h2>
                    <Link to="/search" style={{ fontSize: '0.875rem', fontWeight: 500 }}>View All</Link>
                </div>

                {stats.recentPatients.length === 0 ? (
                    <div style={{ padding: '3rem 0', textAlign: 'center', color: 'var(--text-muted)' }}>
                        No patients registered yet.
                    </div>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border)', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                                <th style={{ paddingBottom: '0.75rem' }}>Patient ID</th>
                                <th style={{ paddingBottom: '0.75rem' }}>Name</th>
                                <th style={{ paddingBottom: '0.75rem' }}>Mobile</th>
                                <th style={{ paddingBottom: '0.75rem' }}>Joined</th>
                                <th style={{ paddingBottom: '0.75rem' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats.recentPatients.map(p => (
                                <tr key={p.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background-color 0.2s' }}>
                                    <td style={{ padding: '1rem 0', fontWeight: '500' }}>{p.id}</td>
                                    <td style={{ padding: '1rem 0' }}>{p.name}</td>
                                    <td style={{ padding: '1rem 0' }}>{p.mobile}</td>
                                    <td style={{ padding: '1rem 0' }}>{p.createdAt ? format(new Date(p.createdAt), 'MMM dd, yyyy') : '-'}</td>
                                    <td style={{ padding: '1rem 0' }}>
                                        <button className="btn btn-secondary" style={{ padding: '0.375rem 0.75rem', fontSize: '0.875rem' }} onClick={() => navigate(`/patient/${p.id}`)}>
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
