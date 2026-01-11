import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = () => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--color-bg-dark)' }}>
            <Sidebar />
            <main style={{
                flex: 1,
                padding: '2rem',
                overflowY: 'auto',
                height: '100vh'
            }}>
                <Header />
                <div className="animate-fade-in">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
