import React from 'react';
import { Activity, Users, AlertCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ title, value, change, icon: Icon, color }) => (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{title}</p>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{value}</h3>
            </div>
            <div style={{
                padding: '0.5rem',
                borderRadius: '12px',
                background: `${color}20`,
                color: color
            }}>
                <Icon size={24} />
            </div>
        </div>
        <div style={{ fontSize: '0.85rem' }}>
            <span style={{ color: 'var(--color-success)', fontWeight: '500' }}>{change}</span>
            <span style={{ color: 'var(--color-text-muted)', marginLeft: '0.5rem' }}>vs last month</span>
        </div>
    </div >
);

const RecentScanRow = ({ name, id, date, type, status, risk }) => (
    <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem',
        borderBottom: '1px solid var(--glass-border)',
        transition: 'background 0.2s',
    }}
        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
    >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                background: '#374151',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.8rem',
                fontWeight: 'bold',
                color: '#9ca3af'
            }}>XR</div>
            <div>
                <p style={{ fontWeight: '500' }}>{name}</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{id}</p>
            </div>
        </div>

        <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>{date}</div>
        <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>{type}</div>

        <div>
            <span style={{
                padding: '0.25rem 0.75rem',
                borderRadius: '99px',
                fontSize: '0.85rem',
                background: status === 'Completed' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                color: status === 'Completed' ? 'var(--color-success)' : 'var(--color-warning)'
            }}>
                {status}
            </span>
        </div>

        <Link to="/analysis/1" className="btn btn-ghost" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
            View Analysis
        </Link>
    </div>
);

const Dashboard = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Dashboard Overview</h2>
                    <p style={{ color: 'var(--color-text-muted)' }}>Welcome back, Dr. Peter. Here's what's happening today.</p>
                </div>
                <Link to="/upload" className="btn btn-primary">
                    + New Scan
                </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                <StatCard title="Total Scans" value="1,284" change="+12%" icon={Activity} color="#00c2ff" />
                <StatCard title="Abnormalities" value="342" change="+5%" icon={AlertCircle} color="#ef4444" />
                <StatCard title="Patients Served" value="892" change="+18%" icon={Users} color="#10b981" />
                <StatCard title="Avg. Analysis Time" value="1.2s" change="-15%" icon={Clock} color="#f59e0b" />
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Recent Scans</h3>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <RecentScanRow name="Meredith Grey" id="PID-2938" date="Today, 09:42 AM" type="Chest X-Ray" status="Completed" risk="High" />
                    <RecentScanRow name="Derek Shepherd" id="PID-2937" date="Today, 09:15 AM" type="Chest X-Ray" status="Processing" risk="Low" />
                    <RecentScanRow name="Cristina Yang" id="PID-2936" date="Yesterday, 04:30 PM" type="Fracture X-Ray" status="Completed" risk="Medium" />
                    <RecentScanRow name="Alex Karev" id="PID-2935" date="Yesterday, 02:12 PM" type="Pneumonia CT" status="Completed" risk="High" />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
