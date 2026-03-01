import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, Settings, Stethoscope } from 'lucide-react';

export default function Layout() {
    return (
        <div className="app-layout">
            <aside className="sidebar">
                <div className="sidebar-brand">
                    <Stethoscope className="logo" size={32} />
                    <div>
                        <h2>Dr. Aminul Islam</h2>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Homoeo Management</span>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    <NavLink to="/" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                        <LayoutDashboard size={20} />
                        <span>Dashboard</span>
                    </NavLink>

                    <NavLink to="/search" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                        <Users size={20} />
                        <span>Patients</span>
                    </NavLink>

                    <NavLink to="/search" className="nav-item">
                        <UserPlus size={20} />
                        <span>New Visit</span>
                    </NavLink>
                </nav>
            </aside>

            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
}
