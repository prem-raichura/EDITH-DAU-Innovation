import React from 'react';
import { User, LogOut, Shield, Mail, Phone, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        // In a real app, clear auth tokens here
        alert("Logging out...");
        navigate('/');
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: 'var(--color-text-main)' }}>Settings</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                {/* User Profile Section */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                        <div style={{
                            width: '100px',
                            height: '100px',
                            background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 15px var(--color-primary-glow)'
                        }}>
                            <User size={48} color="white" />
                        </div>

                        <div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-text-main)' }}>Dr. Peter</h3>
                            <p style={{ color: 'var(--color-primary)', fontWeight: '500' }}>Senior Radiologist</p>
                            <div style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.4rem',
                                marginTop: '0.5rem',
                                padding: '0.25rem 0.75rem',
                                background: 'rgba(16, 185, 129, 0.1)',
                                borderRadius: '99px',
                                color: 'var(--color-success)',
                                fontSize: '0.85rem'
                            }}>
                                <Shield size={14} />
                                <span>Verified License: MED-2023-8492</span>
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                            <div style={{ padding: '0.5rem', background: 'rgba(0,0,0,0.05)', borderRadius: '8px' }}>
                                <Mail size={18} color="var(--color-text-muted)" />
                            </div>
                            <div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Email Address</p>
                                <p style={{ fontWeight: '500', color: 'var(--color-text-main)' }}>dr.peter@edith-health.org</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                            <div style={{ padding: '0.5rem', background: 'rgba(0,0,0,0.05)', borderRadius: '8px' }}>
                                <Phone size={18} color="var(--color-text-muted)" />
                            </div>
                            <div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Phone</p>
                                <p style={{ fontWeight: '500', color: 'var(--color-text-main)' }}>+1 (555) 012-3456</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                            <div style={{ padding: '0.5rem', background: 'rgba(0,0,0,0.05)', borderRadius: '8px' }}>
                                <MapPin size={18} color="var(--color-text-muted)" />
                            </div>
                            <div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Department</p>
                                <p style={{ fontWeight: '500', color: 'var(--color-text-main)' }}>Diagnostic Imaging Wing A</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Account Actions */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--color-text-main)' }}>Account Actions</h4>
                    <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                        Securely sign out of your account on this device.
                    </p>

                    <button
                        onClick={handleLogout}
                        className="btn"
                        style={{
                            background: 'rgba(239, 68, 68, 0.1)',
                            color: 'var(--color-danger)',
                            border: '1px solid rgba(239, 68, 68, 0.2)',
                            width: '100%',
                            justifyContent: 'center'
                        }}
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Settings;
