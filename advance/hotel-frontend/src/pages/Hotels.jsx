import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
import { MOCK_HOTELS } from '../data/mockHotels';

const Hotels = () => {
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [favorites, setFavorites] = useState(new Set());
    const [searchTerm, setSearchTerm] = useState('');
    const [maxPrice, setMaxPrice] = useState(1000);
    const [sortOrder, setSortOrder] = useState('none');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 4;
    const location = useLocation();
    const navigate = useNavigate();
    const searchParams = new URLSearchParams(location.search);
    const searchLocation = searchParams.get('location') || '';

    useEffect(() => {
        const fetchHotels = async () => {
            try {
                const res = await axios.get('http://localhost:8080/api/hotels');
                let data = res.data;
                if (searchLocation) {
                    data = data.filter(h => h.location.toLowerCase().includes(searchLocation.toLowerCase()));
                }
                setHotels(data);
            } catch (err) {
                console.error("Backend fetch failed, using massive mock data for demo");
                let data = MOCK_HOTELS;
                if (searchLocation) {
                    data = data.filter(h => h.location.toLowerCase().includes(searchLocation.toLowerCase()));
                }
                setTimeout(() => {
                    setHotels(data);
                    setLoading(false);
                }, 800);
            }
        };
        fetchHotels();
    }, [searchLocation]);

    const toggleFavorite = (e, id) => {
        e.stopPropagation();
        setFavorites(prev => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    let filteredHotels = hotels.filter(h => {
        const matchesSearch = h.name.toLowerCase().includes(searchTerm.toLowerCase());
        const minPrice = h.rooms?.length > 0 ? Math.min(...h.rooms.map(r => r.pricePerNight)) : 0;
        const matchesPrice = minPrice <= maxPrice;
        return matchesSearch && matchesPrice;
    });

    if (sortOrder === 'low') {
        filteredHotels.sort((a,b) => Math.min(...a.rooms.map(r=>r.pricePerNight)) - Math.min(...b.rooms.map(r=>r.pricePerNight)));
    } else if (sortOrder === 'high') {
        filteredHotels.sort((a,b) => Math.min(...b.rooms.map(r=>r.pricePerNight)) - Math.min(...a.rooms.map(r=>r.pricePerNight)));
    }

    const totalPages = Math.ceil(filteredHotels.length / itemsPerPage);
    const paginatedHotels = filteredHotels.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div className="container" style={{ display: 'flex', gap: '2rem' }}>
            {/* Sidebar Filters */}
            <div style={{ width: '250px', background: 'var(--surface)', padding: '1.5rem', borderRadius: '1rem', height: 'fit-content', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Filters</h3>
                
                <div style={{ marginBottom: '1.5rem' }}>
                    <label className="form-label">Search Hotel</label>
                    <input 
                        type="text" 
                        placeholder="Hotel Name..." 
                        className="form-input"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label className="form-label" style={{display: 'flex', justifyContent: 'space-between'}}>
                        <span>Max Price/Night</span>
                        <span style={{color: 'var(--primary)', fontWeight: 'bold'}}>${maxPrice}</span>
                    </label>
                    <input 
                        type="range" 
                        min="50" max="1000" step="10"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(Number(e.target.value))}
                        style={{ width: '100%', accentColor: 'var(--primary)' }}
                    />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label className="form-label">Sort By Price</label>
                    <select 
                        className="form-input" 
                        value={sortOrder} 
                        onChange={e => setSortOrder(e.target.value)}
                    >
                        <option value="none">Recommended</option>
                        <option value="low">Price: Low to High</option>
                        <option value="high">Price: High to Low</option>
                    </select>
                </div>
            </div>

            {/* Main Content */}
            <div style={{ flex: 1 }}>
                <h2>{searchLocation ? `Hotels in ${searchLocation}` : 'All Hotels'}</h2>
                
                {loading ? (
                    <div style={{textAlign: 'center', marginTop: '4rem'}}>
                        <div className="spinner">💫 Loading premium stays...</div>
                    </div>
                ) : (
                    <>
                        <div className="grid" style={{ marginTop: '1rem' }}>
                            {paginatedHotels.map(hotel => (
                                <div key={hotel.id} className="card" onClick={() => navigate(`/hotels/${hotel.id}`)} style={{cursor: 'pointer', position: 'relative'}}>
                                    <button 
                                        onClick={(e) => toggleFavorite(e, hotel.id)} 
                                        style={{position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: '50%', width:'35px', height:'35px', fontSize: '1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10}}
                                    >
                                        {favorites.has(hotel.id) ? '❤️' : '🤍'}
                                    </button>
                                    <img className="card-img" src={hotel.imageUrl || "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"} alt={hotel.name}/>
                                    <div className="card-content">
                                        <h3 className="card-title">{hotel.name}</h3>
                                        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                                            <p className="card-details" style={{margin:0}}>{hotel.location}</p>
                                            <span style={{color:'var(--primary)', fontWeight:'bold'}}>From ${hotel.rooms?.length > 0 ? Math.min(...hotel.rooms.map(r => r.pricePerNight)) : '-'}</span>
                                        </div>
                                        <div style={{marginTop:'0.5rem', display:'flex', gap:'0.5rem', flexWrap:'wrap'}}>
                                            {hotel.amenities?.split(',').slice(0, 2).map((am, i) => (
                                                <span key={i} className="badge" style={{fontSize: '0.65rem'}}>{am.trim()}</span>
                                            ))}
                                        </div>
                                        <div style={{marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between'}}>
                                            <span style={{color: 'gold', fontSize: '0.9rem'}}>⭐ {hotel.ratings?.location || 9.5} Rating</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {totalPages > 1 && (
                            <div style={{display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '3rem'}}>
                                <button 
                                    className="btn btn-primary" 
                                    style={{width: 'auto', opacity: currentPage === 1 ? 0.5 : 1}} 
                                    disabled={currentPage === 1}
                                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                >
                                    &larr; Prev
                                </button>
                                <span style={{display: 'flex', alignItems: 'center', padding: '0 1rem', background: 'var(--surface)', borderRadius: '0.5rem'}}>{currentPage} of {totalPages}</span>
                                <button 
                                    className="btn btn-primary" 
                                    style={{width: 'auto', opacity: currentPage === totalPages ? 0.5 : 1}} 
                                    disabled={currentPage === totalPages}
                                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                >
                                    Next &rarr;
                                </button>
                            </div>
                        )}

                        {filteredHotels.length === 0 && (
                            <div style={{textAlign:'center', padding:'4rem', background:'var(--surface)', borderRadius:'1rem', marginTop:'2rem'}}>
                                <div style={{fontSize:'3rem', marginBottom:'1rem'}}>🔍</div>
                                <h3>No hotels found matching your filters.</h3>
                                <p style={{color:'var(--text-muted)'}}>Try adjusting your price range or search terms.</p>
                                <button className="btn btn-primary" onClick={() => {setMaxPrice(1000); setSearchTerm('');}} style={{width:'auto', marginTop:'1rem'}}>Clear Filters</button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Hotels;
