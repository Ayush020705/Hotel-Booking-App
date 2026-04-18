export const MOCK_HOTELS = [
    { 
        id: 1, 
        name: 'Grand Ocean Resort', 
        location: 'Maldives', 
        description: 'A beautiful resort by the beach with crystal clear waters and luxurious suites. Experience the ultimate relaxation with overwater bungalows and a world-class scuba diving team ready to take you on an adventure of a lifetime.', 
        imageUrl: 'https://images.unsplash.com/photo-1542314831-c6a4d27ce66b?w=800', 
        gallery: [
            'https://images.unsplash.com/photo-1542314831-c6a4d27ce66b?w=800',
            'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800',
            'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
            'https://images.unsplash.com/photo-1533759413974-9e15f3b745ac?w=800'
        ],
        amenities: 'Pool, Free WiFi, Spa, Gym, Ocean View, Private Chef', 
        rooms: [{id:1, name:'Ocean View Suite', pricePerNight:250, capacity:2, available:true}],
        ratings: { cleanliness: 9.8, location: 9.9, value: 9.0, service: 10.0 }
    },
    { 
        id: 2, 
        name: 'Mountain Peak Inn', 
        location: 'Swiss Alps', 
        description: 'Cozy rooms with breathtaking mountain views. Perfect for a ski getaway or a summer hike. Enjoy our heated indoor pool as you gaze upon the snowy peaks through floor-to-ceiling glass.', 
        imageUrl: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800', 
        gallery: [
            'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
            'https://images.unsplash.com/photo-1584852924151-57d425f1d07c?w=800',
            'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800',
            'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800'
        ],
        amenities: 'Heated Pool, Skiing access, Free Breakfast, Sauna, Fireplace', 
        rooms: [{id:2, name:'Alpine Standard', pricePerNight:120, capacity:2, available:true}, {id: 201, name: 'Peak Master Suite', pricePerNight:340, capacity:4, available:true}],
        ratings: { cleanliness: 9.5, location: 9.8, value: 9.2, service: 9.6 }
    },
    { 
        id: 3, 
        name: 'Urban City Hotel', 
        location: 'New York', 
        description: 'Right in the heart of downtown, steps away from major attractions and shopping. A towering skyscraper hotel featuring a rooftop bar with a 360-degree view of the neon metropolis.', 
        imageUrl: 'https://images.unsplash.com/photo-1551882547-ff40eb0d1b73?w=800', 
        gallery: [
            'https://images.unsplash.com/photo-1551882547-ff40eb0d1b73?w=800',
            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
            'https://images.unsplash.com/photo-1502672260266-1c1c498ed4c7?w=800',
            'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800'
        ],
        amenities: 'City View, Free WiFi, Business Center, Gym, Rooftop Bar', 
        rooms: [{id:3, name:'Downtown King', pricePerNight:180, capacity:2, available:true}],
        ratings: { cleanliness: 9.4, location: 10.0, value: 8.8, service: 9.2 }
    },
    { 
        id: 4, 
        name: 'Parisian Stay', 
        location: 'Paris', 
        description: 'Experience romance in the city of lights. This historically rich building has been modernized to provide ultimate luxury while retaining its 18th-century charm.', 
        imageUrl: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800', 
        gallery: [
            'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800',
            'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
            'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800',
            'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=800'
        ],
        amenities: 'Cafe, Balcony, WiFi, Central, French Dining', 
        rooms: [{id:4, name:'Romantic Suite', pricePerNight:300, capacity:2, available:true}],
        ratings: { cleanliness: 9.6, location: 9.9, value: 9.0, service: 9.7 }
    },
    { 
        id: 5, 
        name: 'Tokyo Neon Inn', 
        location: 'Tokyo', 
        description: 'Futuristic vibes in the center of Shinjuku. Packed with smart-home tech, ultra-fast internet, and automated services, it is a geek\'s paradise combined with supreme comfort.', 
        imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800', 
        gallery: [
            'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800',
            'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
            'https://images.unsplash.com/photo-1523413555809-acc1e6df9c6d?w=800',
            'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800'
        ],
        amenities: 'High Speed WiFi, Arcade, Bar, VR Setup, Smart Room', 
        rooms: [{id:5, name:'Pod Room', pricePerNight:80, capacity:1, available:true}, {id:50, name: 'Neon Suite', pricePerNight: 280, capacity: 2, available:true}],
        ratings: { cleanliness: 10.0, location: 9.7, value: 9.5, service: 9.4 }
    },
    { 
        id: 6, 
        name: 'Desert Oasis Resort', 
        location: 'Dubai', 
        description: 'Ultra luxury in the middle of the dunes. A palatial estate offering helicopter tours, desert safaris, and a 50-meter infinity pool overlooking the sand sea.', 
        imageUrl: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800', 
        gallery: [
            'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
            'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800',
            'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800',
            'https://images.unsplash.com/photo-1541971875076-8f970d573be6?w=800'
        ],
        amenities: 'Infinity Pool, Spa, Butler Service, Helipad, Fine Dining', 
        rooms: [{id:6, name:'Luxury Oasis', pricePerNight:800, capacity:4, available:true}],
        ratings: { cleanliness: 10.0, location: 9.2, value: 8.5, service: 10.0 }
    },
    { 
        id: 7, 
        name: 'Bali Jungles Retreat', 
        location: 'Bali', 
        description: 'Reconnect with nature in our eco-friendly treehouses. Wake up to the sound of tropical birds and participate in our world-renowned morning yoga sessions.', 
        imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800', 
        gallery: [
            'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
            'https://images.unsplash.com/photo-1505993597083-34676be368a1?w=800',
            'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800',
            'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800'
        ],
        amenities: 'Yoga Studio, Vegan Restaurant, Nature Trails, Spa, Organic', 
        rooms: [{id:7, name:'Treehouse', pricePerNight:150, capacity:2, available:true}],
        ratings: { cleanliness: 9.2, location: 9.6, value: 9.8, service: 9.5 }
    },
    { 
        id: 8, 
        name: 'London Classic', 
        location: 'London', 
        description: 'Historic architecture meets modern comfort. Enjoy a cup of tea in our vintage lounge before exploring the iconic streets of London.', 
        imageUrl: 'https://images.unsplash.com/photo-1513635269975-59693e2d8ce2?w=800', 
        gallery: [
            'https://images.unsplash.com/photo-1513635269975-59693e2d8ce2?w=800',
            'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
            'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800',
            'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=800'
        ],
        amenities: 'Pub, Free Breakfast, Metro Access, Historic', 
        rooms: [{id:8, name:'Queen Room', pricePerNight:200, capacity:2, available:true}],
        ratings: { cleanliness: 9.7, location: 9.9, value: 9.3, service: 9.8 }
    },
    { 
        id: 9, 
        name: 'Sydney Harbour Lodge', 
        location: 'Sydney', 
        description: 'Wake up with a direct view of the Opera House. Experience the vibrant culture and beaches of Australia.', 
        imageUrl: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800', 
        gallery: [
            'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800',
            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
            'https://images.unsplash.com/photo-1502672260266-1c1c498ed4c7?w=800',
            'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800'
        ],
        amenities: 'Opera View, Free Breakfast, Beach Access, Surf Lessons', 
        rooms: [{id:9, name:'Harbour Suite', pricePerNight:320, capacity:2, available:true}],
        ratings: { cleanliness: 9.8, location: 10.0, value: 9.1, service: 9.5 }
    },
    { 
        id: 10, 
        name: 'Rome Ancient Villa', 
        location: 'Rome', 
        description: 'Live like a Caesar in a fully restored luxury Roman villa featuring spectacular columns and mosaic baths.', 
        imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800', 
        gallery: [
            'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800',
            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
            'https://images.unsplash.com/photo-1502672260266-1c1c498ed4c7?w=800',
            'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800'
        ],
        amenities: 'Roman Baths, Gourmet Pizza, Wine Tour, Courtyard', 
        rooms: [{id:10, name:'Emperor Suite', pricePerNight:400, capacity:4, available:true}],
        ratings: { cleanliness: 9.9, location: 9.8, value: 9.4, service: 9.9 }
    },
    { 
        id: 11, 
        name: 'Vegas Highroller', 
        location: 'Las Vegas', 
        description: 'Non-stop entertainment on the strip. Features an in-house casino, 3 broadway shows, and 5 Michelin star restaurants.', 
        imageUrl: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=800', 
        gallery: [
            'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=800',
            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
            'https://images.unsplash.com/photo-1502672260266-1c1c498ed4c7?w=800',
            'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800'
        ],
        amenities: 'Casino, VIP Access, Pool Parties, Shows', 
        rooms: [{id:11, name:'Penthouse', pricePerNight:650, capacity:6, available:true}],
        ratings: { cleanliness: 9.3, location: 10.0, value: 8.8, service: 9.4 }
    },
    { 
        id: 12, 
        name: 'Iceland Aurora Igloos', 
        location: 'Reykjavik', 
        description: 'Sleep under the Northern Lights in a heated glass dome. The ultimate bucket list experience.', 
        imageUrl: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800', 
        gallery: [
            'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800',
            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
            'https://images.unsplash.com/photo-1502672260266-1c1c498ed4c7?w=800',
            'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800'
        ],
        amenities: 'Glass Igloo, Aurora Watching, Snowmobiling, Hot Springs', 
        rooms: [{id:12, name:'Aurora Igloo', pricePerNight:450, capacity:2, available:true}],
        ratings: { cleanliness: 9.9, location: 10.0, value: 9.5, service: 9.9 }
    }
];
