import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Upload, FileText, Settings, Activity } from 'lucide-react';
import '../styles/index.css';
import { hover } from 'framer-motion';

const Sidebar = () => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: Upload, label: 'Upload Scan', path: '/upload' },
        { icon: Activity, label: 'Analytics', path: '/analytics' },
        { icon: FileText, label: 'Patients', path: '/patients' },
    ];

    return (
        <aside className="glass-panel" style={{
            width: '250px',
            height: 'calc(100vh - 2rem)',
            margin: '1rem',
            display: 'flex',
            flexDirection: 'column',
            padding: '1.5rem'
        }}>
            <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><a href='/#' style={{ textDecoration: 'none', color: 'inherit' }}>
                {/* <div style={{ width: '32px', height: '32px', background: 'var(--color-primary)', borderRadius: '8px' }}></div> */}
                <h1 style={{ fontSize: '1.5rem', fontWeight: '700', letterSpacing: '-0.5px' }}>EDITH</h1>
            </a></div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            isActive ? 'nav-item active' : 'nav-item'
                        }
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            {/* <div style={{ marginTop: 'auto', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Connected to Edge Node</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.25rem' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-success)' }}></div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-success)' }}>Online</span>
                </div>
            </div> */}
        </aside>
    );
};

export default Sidebar;
