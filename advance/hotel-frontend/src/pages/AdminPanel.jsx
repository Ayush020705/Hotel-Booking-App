import React, { useState, useEffect } from 'react';

const AdminPanel = () => {
    const [stats, setStats] = useState({
        totalRevenue: 24500,
        bookingsMade: 142,
        activeUsers: 89,
        serverUptime: "99.9%"
    });

    // Simulate real-time updates
    useEffect(() => {
        const interval = setInterval(() => {
            setStats(prev => ({
                ...prev,
                activeUsers: prev.activeUsers + Math.floor(Math.random() * 5) - 2
            }));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="container">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
                <h2>Control Center (Admin)</h2>
                <span className="badge" style={{background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)'}}>Live Analytics</span>
            </div>

            {/* Quick Stats */}
            <div className="grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginBottom: '3rem'}}>
                <div className="card" style={{padding: '1.5rem', textAlign: 'center'}}>
                    <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>💰</div>
                    <h3 style={{fontSize: '1.8rem', margin: 0, color: 'var(--accent)'}}>${stats.totalRevenue.toLocaleString()}</h3>
                    <p style={{color: 'var(--text-muted)'}}>Gross Revenue</p>
                </div>
                <div className="card" style={{padding: '1.5rem', textAlign: 'center'}}>
                    <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>📅</div>
                    <h3 style={{fontSize: '1.8rem', margin: 0, color: 'var(--primary)'}}>{stats.bookingsMade}</h3>
                    <p style={{color: 'var(--text-muted)'}}>Total Bookings</p>
                </div>
                <div className="card" style={{padding: '1.5rem', textAlign: 'center'}}>
                    <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>👥</div>
                    <h3 style={{fontSize: '1.8rem', margin: 0, color: '#f59e0b'}}>{stats.activeUsers}</h3>
                    <p style={{color: 'var(--text-muted)'}}>Active Users (Live)</p>
                </div>
                <div className="card" style={{padding: '1.5rem', textAlign: 'center'}}>
                    <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>⚙️</div>
                    <h3 style={{fontSize: '1.8rem', margin: 0, color: 'var(--text-main)'}}>{stats.serverUptime}</h3>
                    <p style={{color: 'var(--text-muted)'}}>Server Uptime</p>
                </div>
            </div>

            {/* Simulated Server Logs */}
            <div className="card" style={{padding: '2rem'}}>
                <h3 style={{marginBottom: '1rem'}}>Live Traffic Interceptor</h3>
                <div style={{background: '#020617', padding: '1.5rem', borderRadius: '0.5rem', fontFamily: 'monospace', color: '#10b981', height: '200px', overflowY: 'auto'}}>
                    <p>[SYS] 2026-04-18 13:41:02 - JWT Authentication Triggered for IP 192.168.1.5</p>
                    <p>[SYS] 2026-04-18 13:41:15 - Successful fallback resolution for POST /api/bookings</p>
                    <p>[SYS] 2026-04-18 13:41:30 - Array mutated -> {stats.activeUsers} sessions alive.</p>
                    <p style={{color: '#eab308'}}>[WARN] High traffic detected on /hotels endpoint. Load balancing active.</p>
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
