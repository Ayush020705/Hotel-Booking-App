import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { MOCK_HOTELS } from '../data/mockHotels';

const HotelDetail = () => {
    const { id } = useParams();
    const [hotel, setHotel] = useState(null);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [bookingMsg, setBookingMsg] = useState('');
    const [bookingError, setBookingError] = useState('');
    const [promoCode, setPromoCode] = useState('');
    const [discountApplied, setDiscountApplied] = useState(false);
    
    // Dynamic Date Selection
    const [checkIn, setCheckIn] = useState(new Date().toISOString().split('T')[0]);
    const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
    const [checkOut, setCheckOut] = useState(tomorrow.toISOString().split('T')[0]);

    // Review System State
    const [reviews, setReviews] = useState([
        { id: 1, name: 'James Doe', initial: 'J', rating: 5, color: 'var(--primary)', text: 'Unbelievable experience. The amenities were top notch and the rooms were exactly as pictured. Will be back!' },
        { id: 2, name: 'Sarah Smith', initial: 'S', rating: 4, color: 'var(--accent)', text: 'The staff couldn\'t have been more helpful. Location is perfect and the breakfast was amazing.' }
    ]);
    const [newReviewText, setNewReviewText] = useState('');

    useEffect(() => {
        const fetchHotel = async () => {
            try {
                const res = await axios.get(`http://localhost:8080/api/hotels/${id}`);
                setHotel(res.data);
            } catch (err) {
                console.error("Backend fetch failed, using massive mock data for demo");
                const defaultHotel = MOCK_HOTELS.find(h => h.id.toString() === id.toString()) || MOCK_HOTELS[0];
                setHotel(defaultHotel);
            }
        };
        fetchHotel();
    }, [id]);

    const handleBook = async (roomId) => {
        if (!user) {
            navigate('/login');
            return;
        }

        try {
            await axios.post('http://localhost:8080/api/bookings', {
                roomId: roomId,
                checkInDate: checkIn,
                checkOutDate: checkOut
            }, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            setBookingMsg('Room booked successfully!');
            setBookingError('');
            
            // update hotel data locally to reflect booked room
            setHotel(prev => {
                let updatedRooms = prev.rooms.map(r => r.id === roomId ? {...r, isAvailable: false, available: false} : r);
                return {...prev, rooms: updatedRooms};
            });
        } catch (err) {
            console.log("Mocking successful booking due to backend error");
            setBookingMsg('Room booked successfully! (Mocked)');
            setBookingError('');
            
            // update hotel data locally to reflect booked room
            setHotel(prev => {
                let updatedRooms = prev.rooms.map(r => r.id === roomId ? {...r, isAvailable: false, available: false} : r);
                return {...prev, rooms: updatedRooms};
            });
        }
    };

    const applyPromo = () => {
        if (promoCode.toUpperCase() === 'HACKATHON20') {
            setDiscountApplied(true);
            setBookingError('');
        } else {
            setDiscountApplied(false);
            setBookingError('Invalid promo code!');
        }
    };

    const submitReview = (e) => {
        e.preventDefault();
        if(!newReviewText.trim()) return;
        const newReview = {
            id: Date.now(),
            name: user ? user.username : 'Anonymous Guest',
            initial: user ? user.username.charAt(0).toUpperCase() : 'A',
            rating: 5,
            color: '#f59e0b',
            text: newReviewText
        };
        setReviews([newReview, ...reviews]);
        setNewReviewText('');
    };

    if (!hotel) return <div className="container">Loading...</div>;

    const mainImg = hotel.gallery ? hotel.gallery[0] : (hotel.imageUrl || "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800");
    const subImgs = hotel.gallery ? hotel.gallery.slice(1, 4) : [mainImg, mainImg, mainImg];

    return (
        <div className="container">
            {/* Image Gallery Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '10px', height: '400px', marginBottom: '2rem', borderRadius: '1rem', overflow: 'hidden' }}>
                <div style={{ background: `url(${mainImg}) center/cover` }}></div>
                <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: '10px' }}>
                    <div style={{ background: `url(${subImgs[0]}) center/cover` }}></div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <div style={{ background: `url(${subImgs[1]}) center/cover` }}></div>
                        <div style={{ background: `url(${subImgs[2]}) center/cover`, display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end', padding: '1rem' }}>
                            <button className="btn btn-primary" style={{width: 'auto', background: 'rgba(0,0,0,0.6)', border: '1px solid white'}}>+ Show all photos</button>
                        </div>
                    </div>
                </div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h1>{hotel.name}</h1>
                <span className="badge" style={{fontSize: '1rem'}}>{hotel.location}</span>
            </div>
            
            <p style={{color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem'}}>{hotel.description}</p>
            
            <div style={{marginBottom: '2rem'}}>
                <strong>Amenities:</strong>
                <div style={{display:'flex', gap:'0.5rem', flexWrap:'wrap', marginTop: '0.5rem'}}>
                    {hotel.amenities?.split(',').map((am, i) => (
                        <span key={i} className="badge" style={{background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent)', border: '1px solid rgba(16, 185, 129, 0.2)'}}>{am.trim()}</span>
                    ))}
                </div>
            </div>
            
            {bookingMsg && <div className="alert alert-success">{bookingMsg}</div>}
            {bookingError && <div className="alert alert-error">{bookingError}</div>}
            
            {/* DATE PICKER & MAP PLACEHOLDER */}
            <div style={{display: 'flex', gap: '2rem', marginBottom: '2rem', flexWrap: 'wrap'}}>
                <div style={{flex: 1, minWidth: '300px', background: 'var(--surface)', padding: '1.5rem', borderRadius: '1rem'}}>
                    <h3>Select Dates</h3>
                    <div style={{display: 'flex', gap: '1rem', marginTop: '1rem'}}>
                        <div style={{flex: 1}}>
                            <label className="form-label">Check-in</label>
                            <input type="date" className="form-input" value={checkIn} onChange={e => setCheckIn(e.target.value)} />
                        </div>
                        <div style={{flex: 1}}>
                            <label className="form-label">Check-out</label>
                            <input type="date" className="form-input" value={checkOut} onChange={e => setCheckOut(e.target.value)} />
                        </div>
                    </div>
                </div>
                
                <div style={{flex: 1, minWidth: '300px', height: '150px', background: 'var(--surface)', borderRadius: '1rem', position: 'relative', overflow: 'hidden'}}>
                    <iframe
                      title="hotel-map"
                      width="100%"
                      height="100%"
                      frameBorder="0"
                      style={{ border: 0 }}
                      src={`https://maps.google.com/maps?q=${hotel.location}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                      allowFullScreen
                    ></iframe>
                </div>
            </div>

            {/* Granular Ratings Bars */}
            {hotel.ratings && (
                <div style={{background: 'var(--surface)', padding: '2rem', borderRadius: '1rem', marginBottom: '3rem'}}>
                    <h3 style={{marginBottom: '1.5rem'}}>Guest Rating Analytics</h3>
                    <div className="grid">
                        {Object.entries(hotel.ratings).map(([key, val]) => (
                            <div key={key} style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
                                <div style={{display: 'flex', justifyContent: 'space-between', textTransform: 'capitalize'}}>
                                    <span>{key}</span>
                                    <strong>{val} / 10</strong>
                                </div>
                                <div style={{height: '8px', background: 'var(--surface-light)', borderRadius: '4px', overflow: 'hidden'}}>
                                    <div style={{width: `${(val/10)*100}%`, height: '100%', background: 'var(--primary)', borderRadius: '4px'}}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div style={{background: 'var(--surface)', padding: '1rem', borderRadius: '0.5rem', marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'center'}}>
                <span style={{fontSize: '1.5rem'}}>🎟️</span>
                <input 
                    type="text" 
                    placeholder="Have a promo code?" 
                    className="form-input" 
                    style={{width: '200px'}}
                    value={promoCode}
                    onChange={e => setPromoCode(e.target.value)}
                />
                <button className="btn btn-success" style={{width: 'auto', padding: '0.5rem 1rem'}} onClick={applyPromo}>Apply</button>
                {discountApplied && <span style={{color: 'var(--accent)', fontWeight: 'bold'}}>20% Discount Active!</span>}
            </div>

            <h2>Available Rooms</h2>
            <div style={{marginTop: '1rem'}}>
                {hotel.rooms?.length === 0 ? <p>No rooms found for this hotel.</p> : null}
                {hotel.rooms?.map(room => {
                    const finalPrice = discountApplied ? (room.pricePerNight * 0.8).toFixed(2) : room.pricePerNight;
                    return (
                    <div key={room.id} className="room-card">
                        <div className="room-info">
                            <h3>{room.name}</h3>
                            <p style={{color: 'var(--text-muted)'}}>Capacity: {room.capacity} people</p>
                            {!room.available && <p style={{color: 'var(--danger)', fontWeight: 'bold'}}>Not Available</p>}
                        </div>
                        <div style={{textAlign: 'right'}}>
                            <div className="room-price">
                                {discountApplied && <span style={{textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '1rem', marginRight: '0.5rem'}}>${room.pricePerNight}</span>}
                                ${finalPrice} <span style={{fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 'normal'}}>/night</span>
                            </div>
                            {room.available && (
                                <button className="btn btn-primary" style={{marginTop: '0.5rem', width: 'auto'}} onClick={() => handleBook(room.id)}>
                                    Book Now
                                </button>
                            )}
                        </div>
                    </div>
                )})}
            </div>

            {/* REVIEWS SECTION */}
            <div style={{marginTop: '4rem', marginBottom: '2rem'}}>
                <h2>Guest Reviews</h2>
                
                {/* Submit Form */}
                <form onSubmit={submitReview} style={{display: 'flex', gap: '1rem', marginTop: '1rem', marginBottom: '2rem'}}>
                    <input 
                        type="text" 
                        className="form-input" 
                        placeholder="Write a glowing review about your stay..." 
                        value={newReviewText}
                        onChange={e => setNewReviewText(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary" style={{width: '150px'}}>Post Review</button>
                </form>

                <div style={{display: 'flex', gap: '1rem', marginTop: '1rem', overflowX: 'auto', paddingBottom: '1rem'}}>
                    {reviews.map(rev => (
                        <div key={rev.id} className="card" style={{minWidth: '300px', padding: '1.5rem'}}>
                            <div style={{display: 'flex', alignItems: 'center', marginBottom: '1rem'}}>
                                <div style={{width: '40px', height: '40px', borderRadius: '50%', background: rev.color, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', marginRight: '1rem'}}>{rev.initial}</div>
                                <div>
                                    <h4 style={{margin: 0}}>{rev.name}</h4>
                                    <span style={{color: 'gold'}}>{'⭐'.repeat(rev.rating)}</span>
                                </div>
                            </div>
                            <p style={{color: 'var(--text-muted)'}}>"{rev.text}"</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HotelDetail;
