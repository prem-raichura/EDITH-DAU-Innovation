import React from 'react';
import {
    LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { Activity, TrendingUp, Target, Database } from 'lucide-react';

const Analytics = () => {
    // Mock Data
    const monthlyData = [
        { name: 'Jan', scans: 400, accuracy: 88 },
        { name: 'Feb', scans: 300, accuracy: 89 },
        { name: 'Mar', scans: 550, accuracy: 91 },
        { name: 'Apr', scans: 480, accuracy: 90 },
        { name: 'May', scans: 600, accuracy: 93 },
        { name: 'Jun', scans: 750, accuracy: 94 },
        { name: 'Jul', scans: 850, accuracy: 95 },
    ];

    const diseaseData = [
        { name: 'Pneumonia', value: 45 },
        { name: 'Tuberculosis', value: 25 },
        { name: 'Fractures', value: 20 },
        { name: 'Normal', value: 10 },
    ];

    const COLORS = ['#00c2ff', '#ef4444', '#f59e0b', '#10b981'];

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="glass-panel" style={{ padding: '0.75rem', border: '1px solid var(--glass-border)' }}>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>{label}</p>
                    <p style={{ color: '#fff', fontWeight: 'bold' }}>
                        {payload[0].value} {payload[0].name === 'scans' ? 'Scans' : '%'}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>System Analytics</h2>
                    <p style={{ color: 'var(--color-text-muted)' }}>Performance metrics and disease distribution analysis.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="glass-panel btn" style={{ padding: '0.5rem 1rem' }}>Last 7 Days</button>
                    <button className="btn btn-primary">Export Report</button>
                </div>
            </div>

            {/* Top Stats Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <div style={{ padding: '0.5rem', background: 'rgba(0, 194, 255, 0.1)', borderRadius: '8px' }}>
                            <TrendingUp size={20} color="var(--color-primary)" />
                        </div>
                        <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Scan Volume</span>
                    </div>
                    <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>3,248</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-success)', marginTop: '0.25rem' }}>+12.5% from last month</p>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <div style={{ padding: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '8px' }}>
                            <Target size={20} color="var(--color-success)" />
                        </div>
                        <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Model Accuracy</span>
                    </div>
                    <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>95.2%</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-success)', marginTop: '0.25rem' }}>+1.8% improvement</p>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <div style={{ padding: '0.5rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '8px' }}>
                            <Activity size={20} color="var(--color-warning)" />
                        </div>
                        <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Avg. Inference</span>
                    </div>
                    <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>1.2s</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-success)', marginTop: '0.25rem' }}>-0.3s faster</p>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <div style={{ padding: '0.5rem', background: 'rgba(79, 70, 229, 0.1)', borderRadius: '8px' }}>
                            <Database size={20} color="var(--color-secondary)" />
                        </div>
                        <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Edge Sync</span>
                    </div>
                    <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>100%</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>Fully Synchronized</p>
                </div>
            </div>

            {/* Charts Section */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', minHeight: '400px' }}>

                {/* Main Chart */}
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Scan Volume Trends</h3>
                    <div style={{ flex: 1, width: '100%', minHeight: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={monthlyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#00c2ff" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#00c2ff" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="name" stroke="#9ca3af" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                                <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Area type="monotone" dataKey="scans" stroke="var(--color-primary)" fillOpacity={1} fill="url(#colorScans)" strokeWidth={3} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Breakdown Chart */}
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Disease Distribution</h3>
                    <div style={{ flex: 1, width: '100%', minHeight: '150px', position: 'relative' }}>
                        <ResponsiveContainer width="100%" height="60%">
                            <PieChart>
                                <Pie
                                    data={diseaseData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {diseaseData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>

                        {/* Custom Legend */}
                        <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {diseaseData.map((entry, index) => (
                                <div key={entry.name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: COLORS[index] }}></div>
                                        <span style={{ color: 'var(--color-text-muted)' }}>{entry.name}</span>
                                    </div>
                                    <span style={{ fontWeight: 'bold' }}>{entry.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Analytics;
