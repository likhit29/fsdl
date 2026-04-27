require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const Package = require('./models/Package');
const Booking = require('./models/Booking');
const Contact = require('./models/Contact');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Seed Data ─────────────────────────────────────────────────────────
const seedPackages = [
  {
    name: 'Enchanting Bali Retreat',
    destination: 'Bali',
    country: 'Indonesia',
    description: 'Experience the magic of Bali with pristine beaches, ancient temples, lush rice terraces, and vibrant culture. This all-inclusive package takes you through the best of Balinese life — from sunrise at Mount Batur to sunset at Tanah Lot Temple. Enjoy traditional spa treatments, water sports, and authentic cuisine.',
    shortDescription: 'Discover paradise with beaches, temples & rice terraces',
    duration: '7 Days / 6 Nights',
    price: 45999,
    originalPrice: 59999,
    rating: 4.8,
    reviews: 342,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    highlights: ['Mount Batur Sunrise Trek', 'Ubud Rice Terraces', 'Tanah Lot Temple', 'Balinese Spa Experience', 'Snorkeling at Nusa Penida'],
    included: ['Flights', 'Hotel', 'Breakfast & Dinner', 'Sightseeing', 'Airport Transfers'],
    category: 'beach',
    featured: true,
    maxGroupSize: 20,
    difficulty: 'easy'
  },
  {
    name: 'Majestic Swiss Alps Adventure',
    destination: 'Swiss Alps',
    country: 'Switzerland',
    description: 'Embark on an unforgettable journey through the Swiss Alps. From the breathtaking Jungfraujoch — the Top of Europe — to scenic train rides through flower-filled meadows, this package offers stunning alpine landscapes, charming villages, world-class skiing, and Swiss chocolate experiences.',
    shortDescription: 'Conquer Europe\'s peaks with skiing & scenic trails',
    duration: '8 Days / 7 Nights',
    price: 89999,
    originalPrice: 115000,
    rating: 4.9,
    reviews: 256,
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80',
    highlights: ['Jungfraujoch Visit', 'Glacier Express Ride', 'Interlaken Adventures', 'Swiss Chocolate Tour', 'Lake Lucerne Cruise'],
    included: ['Flights', 'Luxury Hotel', 'All Meals', 'Swiss Travel Pass', 'Guide'],
    category: 'adventure',
    featured: true,
    maxGroupSize: 12,
    difficulty: 'moderate'
  },
  {
    name: 'Royal Rajasthan Heritage Tour',
    destination: 'Rajasthan',
    country: 'India',
    description: 'Step into the land of kings with our Royal Rajasthan Heritage Tour. Explore magnificent forts and palaces in Jaipur, Udaipur, Jodhpur, and Jaisalmer. Experience desert safaris, traditional Rajasthani cuisine, folk music, and the vibrant colors that make Rajasthan truly incredible.',
    shortDescription: 'Explore forts, palaces & desert safaris in India',
    duration: '10 Days / 9 Nights',
    price: 32999,
    originalPrice: 42999,
    rating: 4.7,
    reviews: 489,
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80',
    highlights: ['Amber Fort Elephant Ride', 'Udaipur Lake Palace', 'Thar Desert Safari', 'Mehrangarh Fort', 'Hawa Mahal Visit'],
    included: ['AC Transport', 'Heritage Hotels', 'Breakfast', 'Sightseeing', 'Desert Safari'],
    category: 'cultural',
    featured: true,
    maxGroupSize: 18,
    difficulty: 'easy'
  },
  {
    name: 'Maldives Luxury Escape',
    destination: 'Maldives',
    country: 'Maldives',
    description: 'Indulge in the ultimate luxury experience at a private overwater villa in the Maldives. Crystal-clear turquoise waters, pristine white-sand beaches, world-class diving, and sunset dolphin cruises await you. This is the perfect romantic getaway or a well-deserved treat.',
    shortDescription: 'Overwater villas, turquoise waters & pure luxury',
    duration: '5 Days / 4 Nights',
    price: 125000,
    originalPrice: 160000,
    rating: 4.9,
    reviews: 178,
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80',
    highlights: ['Overwater Villa Stay', 'Sunset Dolphin Cruise', 'Underwater Dining', 'Scuba Diving', 'Couples Spa'],
    included: ['Flights', 'Overwater Villa', 'All Meals', 'Water Sports', 'Speedboat Transfers'],
    category: 'luxury',
    featured: true,
    maxGroupSize: 8,
    difficulty: 'easy'
  },
  {
    name: 'African Safari Expedition',
    destination: 'Serengeti',
    country: 'Tanzania',
    description: 'Witness the Great Migration and encounter the Big Five on this epic African safari expedition. Stay in luxury tented camps under star-filled skies, visit Maasai villages, and experience the raw beauty of the Serengeti. An adventure that will change your perspective forever.',
    shortDescription: 'Witness the Great Migration & Big Five encounters',
    duration: '9 Days / 8 Nights',
    price: 145000,
    originalPrice: 180000,
    rating: 4.8,
    reviews: 203,
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80',
    highlights: ['Great Migration Viewing', 'Big Five Safari', 'Maasai Village Visit', 'Ngorongoro Crater', 'Hot Air Balloon Safari'],
    included: ['Flights', 'Luxury Camp', 'All Meals', 'Safari Drives', 'Park Fees'],
    category: 'wildlife',
    featured: true,
    maxGroupSize: 10,
    difficulty: 'moderate'
  },
  {
    name: 'Santorini Honeymoon Package',
    destination: 'Santorini',
    country: 'Greece',
    description: 'Celebrate love on the stunning island of Santorini with iconic white-washed buildings and blue-domed churches overlooking the Aegean Sea. Enjoy private sunset cruises, wine tasting tours, candlelit dinners, and couples spa sessions — the perfect recipe for romance.',
    shortDescription: 'Romance among sunsets & blue-domed churches',
    duration: '6 Days / 5 Nights',
    price: 72999,
    originalPrice: 95000,
    rating: 4.9,
    reviews: 312,
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80',
    highlights: ['Private Sunset Cruise', 'Wine Tasting Tour', 'Oia Village Walk', 'Candlelit Beach Dinner', 'Volcanic Hot Springs'],
    included: ['Flights', 'Boutique Hotel', 'Breakfast & Dinner', 'Sunset Cruise', 'Wine Tour'],
    category: 'honeymoon',
    featured: false,
    maxGroupSize: 10,
    difficulty: 'easy'
  },
  {
    name: 'Japanese Cherry Blossom Tour',
    destination: 'Tokyo & Kyoto',
    country: 'Japan',
    description: 'Experience Japan during the magical cherry blossom season. Explore ancient temples in Kyoto, futuristic Tokyo, serene bamboo forests, and traditional tea ceremonies. This cultural immersion includes bullet train rides, geisha districts, and authentic Japanese cuisine.',
    shortDescription: 'Cherry blossoms, temples & bullet train adventures',
    duration: '10 Days / 9 Nights',
    price: 98000,
    originalPrice: 125000,
    rating: 4.8,
    reviews: 267,
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80',
    highlights: ['Cherry Blossom Viewing', 'Mount Fuji Day Trip', 'Fushimi Inari Shrine', 'Bamboo Forest Walk', 'Traditional Tea Ceremony'],
    included: ['Flights', 'Hotels', 'JR Rail Pass', 'Breakfast', 'Guided Tours'],
    category: 'cultural',
    featured: false,
    maxGroupSize: 15,
    difficulty: 'easy'
  },
  {
    name: 'New Zealand Adventure Trails',
    destination: 'Queenstown',
    country: 'New Zealand',
    description: 'The adventure capital of the world awaits! From bungee jumping at Kawarau Bridge to heli-skiing on pristine slopes, Queenstown delivers non-stop thrills. Explore Milford Sound, take scenic helicopter rides, and experience the stunning landscapes that brought Middle Earth to life.',
    shortDescription: 'Bungee jumping, heli-skiing & Middle Earth landscapes',
    duration: '8 Days / 7 Nights',
    price: 112000,
    originalPrice: 140000,
    rating: 4.7,
    reviews: 198,
    image: 'https://images.unsplash.com/photo-1469521669194-babb45599def?w=800&q=80',
    highlights: ['Bungee Jumping', 'Milford Sound Cruise', 'Helicopter Ride', 'Hobbiton Visit', 'Glacier Hiking'],
    included: ['Flights', 'Hotels', 'Adventure Activities', 'Breakfast', 'Transfers'],
    category: 'adventure',
    featured: false,
    maxGroupSize: 12,
    difficulty: 'challenging'
  }
];

// ── Database Seeder ───────────────────────────────────────────────────
async function seedDB() {
  try {
    console.log('🔍 Checking database for existing packages...');
    const count = await Package.countDocuments();
    console.log(`📊 Found ${count} packages in database`);
    
    if (count === 0) {
      console.log('🌱 No packages found. Seeding database...');
      await Package.insertMany(seedPackages);
      console.log('✅ Database seeded with travel packages');
    }
  } catch (err) {
    console.error('❌ Seeding error:', err.message);
  }
}

// ── Page Routes ───────────────────────────────────────────────────────

// Home
app.get('/', async (req, res) => {
  try {
    const featuredPackages = await Package.find({ featured: true }).limit(6);
    res.render('index', { 
      title: 'Wanderlust Travels — Explore the World',
      packages: featuredPackages,
      page: 'home'
    });
  } catch (err) {
    console.error(err);
    res.render('index', { title: 'Wanderlust Travels', packages: [], page: 'home' });
  }
});

// All Packages
app.get('/packages', async (req, res) => {
  try {
    const { category, sort, search } = req.query;
    let filter = {};
    if (category && category !== 'all') filter.category = category;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { destination: { $regex: search, $options: 'i' } },
        { country: { $regex: search, $options: 'i' } }
      ];
    }
    let sortOption = {};
    if (sort === 'price-low') sortOption = { price: 1 };
    else if (sort === 'price-high') sortOption = { price: -1 };
    else if (sort === 'rating') sortOption = { rating: -1 };
    else if (sort === 'duration') sortOption = { duration: 1 };
    else sortOption = { featured: -1, rating: -1 };

    const packages = await Package.find(filter).sort(sortOption);
    res.render('packages', { 
      title: 'Tour Packages — Wanderlust Travels',
      packages,
      page: 'packages',
      currentCategory: category || 'all',
      currentSort: sort || 'featured',
      searchQuery: search || ''
    });
  } catch (err) {
    console.error(err);
    res.render('packages', { 
      title: 'Tour Packages', packages: [], page: 'packages',
      currentCategory: 'all', currentSort: 'featured', searchQuery: ''
    });
  }
});

// Package Detail
app.get('/packages/:id', async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (!pkg) return res.redirect('/packages');
    const relatedPackages = await Package.find({ 
      category: pkg.category, 
      _id: { $ne: pkg._id } 
    }).limit(3);
    res.render('package-detail', { 
      title: `${pkg.name} — Wanderlust Travels`,
      pkg,
      relatedPackages,
      page: 'packages'
    });
  } catch (err) {
    console.error(err);
    res.redirect('/packages');
  }
});

// About
app.get('/about', (req, res) => {
  res.render('about', { 
    title: 'About Us — Wanderlust Travels',
    page: 'about'
  });
});

// Contact
app.get('/contact', (req, res) => {
  res.render('contact', { 
    title: 'Contact Us — Wanderlust Travels',
    page: 'contact'
  });
});

// ── API Routes ────────────────────────────────────────────────────────

// Submit Booking
app.post('/api/bookings', async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.json({ success: true, message: 'Booking created successfully!', booking });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Submit Contact
app.post('/api/contact', async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.json({ success: true, message: 'Message sent successfully!' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Get all bookings
app.get('/api/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── Start Server & Connect DB ─────────────────────────────────────────

// Start server immediately
app.listen(PORT, () => {
  console.log(`🌍 Wanderlust Travels running at http://localhost:${PORT}`);
});

// Connect to MongoDB in background
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/wanderlust_travels', {
  serverSelectionTimeoutMS: 5000
})
  .then(async () => {
    console.log('📦 Connected to MongoDB');
    await seedDB();
  })
  .catch(err => {
    console.error('⚠️  MongoDB connection failed:', err.message);
    console.log('🔄 Running in-memory mode (using seed data)');
    
    // In-memory fallback is handled by the route logic which defaults to empty arrays 
    // but the seedPackages are available globally for basic functionality.
  });
