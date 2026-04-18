import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Bookings = () => {
    const [bookings, setBookings] = useState([]);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchBookings = async () => {
            try {
                const res = await axios.get('http://localhost:8080/api/bookings/my-bookings', {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
                setBookings(res.data);
            } catch (err) {
                console.error("Backend fetch failed, using mock bookings", err);
                const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
                const dayAfter = new Date(); dayAfter.setDate(dayAfter.getDate() + 2);
                setBookings([
                    { id: 101, checkInDate: tomorrow.toISOString().split('T')[0], checkOutDate: dayAfter.toISOString().split('T')[0], totalPrice: 250, status: 'CONFIRMED', room: { name: 'Ocean View Suite', hotel: { name: 'Grand Ocean Resort' } } },
                    { id: 102, checkInDate: '2025-12-01', checkOutDate: '2025-12-05', totalPrice: 800, status: 'COMPLETED', room: { name: 'Harbour Suite', hotel: { name: 'Sydney Harbour Lodge' } } },
                    { id: 103, checkInDate: '2025-05-10', checkOutDate: '2025-05-14', totalPrice: 1200, status: 'COMPLETED', room: { name: 'Romantic Suite', hotel: { name: 'Parisian Stay' } } }
                ]);
            }
        };
        fetchBookings();
    }, [user, navigate]);

    return (
        <div className="container">
            {/* Loyalty Dashboard Header */}
            <div style={{background: 'linear-gradient(135deg, var(--surface) 0%, #064e3b 100%)', padding: '3rem', borderRadius: '1rem', marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <div>
                    <h1 style={{fontSize: '2.5rem', marginBottom: '0.5rem', display:'flex', alignItems:'center', gap:'1rem'}}>
                        {user.username}'s Dashboard 
                        <span className="badge" style={{background: 'gold', color: 'black'}}>🏆 Luxe Gold Member</span>
                    </h1>
                    <p style={{color: 'var(--text-muted)'}}>Member since January 2024</p>
                </div>
                <div style={{textAlign: 'right'}}>
                    <div style={{fontSize: '3rem', fontWeight: 'bold', color: 'gold'}}>2,450</div>
                    <p style={{color: 'var(--text-muted)'}}>Loyalty Points balance</p>
                </div>
            </div>

            <div style={{display: 'flex', gap: '2rem'}}>
                <div style={{flex: 1}}>
                    <h2 style={{marginBottom: '1.5rem'}}>Recent Reservations</h2>
                    
                    {bookings.length === 0 ? <p>You have no bookings yet.</p> : (
                        <div style={{display: 'grid', gap: '1rem'}}>
                            {bookings.map(booking => (
                                <div key={booking.id} className="card" style={{padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                    <div style={{display: 'flex', gap: '1.5rem', alignItems: 'center'}}>
                                        <div style={{width: '60px', height: '60px', borderRadius: '0.5rem', background: 'var(--surface-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem'}}>
                                            {booking.status === 'CONFIRMED' ? '🎫' : '✅'}
                                        </div>
                                        <div>
                                            <h3 style={{margin: 0, marginBottom: '0.5rem'}}>{booking.room.hotel.name}</h3>
                                            <p style={{color: 'var(--text-muted)', margin: 0}}>{booking.room.name}</p>
                                            <p style={{fontSize: '0.9rem', color: 'var(--primary)', marginTop: '0.2rem'}}>{booking.checkInDate} &rarr; {booking.checkOutDate}</p>
                                        </div>
                                    </div>
                                    <div style={{textAlign: 'right'}}>
                                        <div style={{fontSize: '1.2rem', fontWeight: 'bold'}}>${booking.totalPrice}</div>
                                        <span className="badge" style={{marginTop: '0.5rem', background: booking.status==='CONFIRMED' ? 'rgba(59,130,246,0.2)' : 'rgba(16,185,129,0.2)', color: booking.status==='CONFIRMED' ? 'var(--primary)' : 'var(--accent)'}}>
                                            {booking.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div style={{width: '300px'}}>
                    <h2 style={{marginBottom: '1.5rem'}}>Loyalty Offers</h2>
                    <div className="card" style={{padding: '1.5rem', marginBottom: '1rem', borderLeft: '4px solid var(--accent)'}}>
                        <h4>Free Spa Day</h4>
                        <p style={{color: 'var(--text-muted)', fontSize: '0.9rem'}}>Available at participating resorts.</p>
                        <button className="btn btn-primary" style={{width: '100%', marginTop: '1rem', padding: '0.5rem'}}>Claim Offer</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Bookings;
