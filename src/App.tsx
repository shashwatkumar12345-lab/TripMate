import React, { useState, useEffect } from 'react';
import { Bell, Search, Star, ShieldCheck, Users, Calendar, Home, Compass, MessageSquare, User, MapPin, Navigation, ChevronDown, Settings, LogOut, Heart, Map, Camera, LayoutDashboard, Briefcase, BarChart3, CheckCircle2, Clock, TrendingUp, Plus, Edit, Trash2, Globe, Building2, Mail, Phone, FileText, Check, ArrowRight, Upload, Info, X, CreditCard, Smartphone, Landmark, QrCode, Wallet, Coins, Eye, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { PaymentMethodSelector } from './components/PaymentMethodSelector';

const getImageUrl = (seed: string) => {
  const raw = (seed || "").trim();
  if (!raw) return 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80';
  if (raw.startsWith('http://') || raw.startsWith('https://') || raw.startsWith('data:image')) return raw;

  const s = raw.toLowerCase();

  // For people / avatars
  const people = ['aarav', 'rohan', 'sneha', 'priya', 'vikram', 'anita', 'rahul', 'siddharth', 'agency', 'sharma', 'patel', 'jain', 'singh', 'desai', 'neha', 'pooja', 'karan', 'simran', 'arjun', 'meera', 'you', 'guest', 'user'];
  if (people.some(p => s.includes(p))) {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(raw)}&background=ffe4e6&color=e11d48&bold=true&rounded=true`;
  }

  const imageMap: Record<string, string> = {
    'goa': '1512343879784-a960bf40e7f2',
    'mountain': '1464822759023-fed622ff2c3b',
    'snow': '1483921020237-2ff51e8e4b22',
    'tajmahal': '1564507592333-c60657eea523',
    'beach': '1507525428034-b723cf961d3e',
    'kerala': '1602216056096-3b40cc0c9944',
    'alleppey': '1602216056096-3b40cc0c9944',
    'munnar': '1590050752117-238cb0fb12b1',
    'rajasthan': '1477587458883-47145ed94245',
    'jaipur': '1477587458883-47145ed94245',
    'udaipur': '1566073771259-6a8506099945',
    'varanasi': '1561361513-2d000a50f0dc',
    'agra': '1564507592333-c60657eea523',
    'coorg': '1590050752117-238cb0fb12b1',
    'alibaug': '1507525428034-b723cf961d3e',
    'hills': '1518548419970-58e3b4079ab2',
    'gokarna': '1512343879784-a960bf40e7f2',
    'wayanad': '1602216056096-3b40cc0c9944',
    'kodaikanal': '1590050752117-238cb0fb12b1',
    'manali': '1464822759023-fed622ff2c3b',
    'shimla': '1506744038136-46273834b3fb',
    'ladakh': '1506744038136-46273834b3fb',
    'rishikesh': '1506744038136-46273834b3fb',
    'meghalaya': '1501854140801-50d01698950b',
    'darjeeling': '1506744038136-46273834b3fb',
    'sundarbans': '1501854140801-50d01698950b',
    'digha': '1507525428034-b723cf961d3e',
    'mandarmani': '1507525428034-b723cf961d3e',
    'grouptrip': '1539635278303-d4002c07eae3',
    'travel': '1488085061387-422e29b40080',
    'nature': '1501854140801-50d01698950b',
    'lake': '1506744038136-46273834b3fb',
    'fort': '1477587458883-47145ed94245',
    'temple': '1561361513-2d000a50f0dc',
    'safari': '1516426122078-c23e76319801',
    'resort': '1566073771259-6a8506099945',
    'camp': '1504280390367-361c6d9f38f4',
    'tea': '1590050752117-238cb0fb12b1'
  };

  for (const key in imageMap) {
    if (s.includes(key)) return `https://images.unsplash.com/photo-${imageMap[key]}?w=800&q=80`;
  }

  // Fallback array of guaranteed high-resolution Unsplash travel photos chosen deterministically
  const fallbackPhotos = [
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80',
    'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80',
    'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80',
    'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80',
    'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800&q=80'
  ];

  let hash = 0;
  for (let i = 0; i < s.length; i++) hash += s.charCodeAt(i);
  return fallbackPhotos[hash % fallbackPhotos.length];
};

const getTodayStr = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const todayStr = getTodayStr();
const maxFutureDateStr = '2099-12-31';

const sanitizeDate = (val: string, minDate: string = todayStr): string => {
  if (!val) return '';
  const parts = val.split('-');
  if (parts.length === 3) {
    let [year, month, day] = parts;
    if (year.length > 4) {
      year = year.slice(0, 4);
      val = `${year}-${month}-${day}`;
    }
  }
  if (val && val < minDate) return minDate;
  if (val && val > maxFutureDateStr) return maxFutureDateStr;
  return val;
};

export default function App() {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingForm, setBookingForm] = useState({ name: '', email: '', phone: '', travelers: 1, date: '', requests: '' });
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [joinForm, setJoinForm] = useState({ travelers: [{ name: "", age: "", gender: "", photo: null, extraDetails: "" }] });
  const [showSplash, setShowSplash] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'traveller' | 'agency' | null>(null);
  const [showAgencySetup, setShowAgencySetup] = useState(false);
  const [showAgencyWelcome, setShowAgencyWelcome] = useState(false);
  const [loginType, setLoginType] = useState<'traveller' | 'agency'>('traveller');
  const [agencyEmail, setAgencyEmail] = useState("");
  const [agencyPassword, setAgencyPassword] = useState("");
  const [agencyProfile, setAgencyProfile] = useState({
    name: '',
    description: '',
    website: '',
    location: '',
    phone: '',
    logo: '',
    specialties: [] as string[],
    verified: false
  });
  const [agencyDashboardTab, setAgencyDashboardTab] = useState<'overview' | 'requests' | 'quotes' | 'bookings' | 'revenue' | 'profile'>('overview');
  const [dashboardMonth, setDashboardMonth] = useState(new Date().toISOString().slice(0, 7));
  const [requestFilter, setRequestFilter] = useState('All');
  const [agencyRequests, setAgencyRequests] = useState([
    { id: 1, name: 'Rahul Sharma', destination: 'Bali, Indonesia', date: 'May 15, 2026', people: 2, budget: '₹40,000', requirements: 'Ocean view, vegetarian food', timestamp: '2 hours ago', status: 'New' },
    { id: 2, name: 'Priya Patel', destination: 'Maldives', date: 'June 10, 2026', people: 2, budget: '₹1,20,000', requirements: 'Water villa, honeymoon package', timestamp: '5 hours ago', status: 'New' },
    { id: 3, name: 'Siddharth Jain', destination: 'Dubai, UAE', date: 'May 20, 2026', people: 4, budget: '₹2,00,000', requirements: 'Family friendly, desert safari included', timestamp: '1 day ago', status: 'In Progress' },
  ]);
  const [agencyQuotes, setAgencyQuotes] = useState<any[]>([]);
  const [quotesSectionTab, setQuotesSectionTab] = useState<'custom_quotes' | 'published_trips'>('published_trips');
  const [showCreateTripModal, setShowCreateTripModal] = useState(false);
  const [publishedAgencyTrips, setPublishedAgencyTrips] = useState<any[]>([
    {
      id: 501,
      title: '5D/4N Royal Kerala Backwaters & Houseboat Cruise',
      destination: 'Kerala',
      type: 'Nature',
      price: '₹22,500',
      capacity: 15,
      dates: 'Nov 15 - Nov 20, 2026',
      img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80',
      agency: { name: 'TripMate Travel Agency', rating: 4.9, verified: true },
      overview: 'Immerse yourself in coconut groves, tranquil backwaters, and luxury houseboat stays with authentic South Indian cuisine.',
      costBreakdown: [
        { item: 'Accommodation (Houseboat & Resort)', cost: '₹8,500' },
        { item: 'Local Transfers & Airport Cab', cost: '₹5,000' },
        { item: 'All Meals & Kerala Cuisine', cost: '₹4,500' },
        { item: 'Sightseeing & Cruise Entry Passes', cost: '₹3,500' },
        { item: 'Taxes & Guide Charges', cost: '₹1,000' }
      ],
      itinerary: [
        { day: 1, title: 'Arrival in Kochi & Fort Kochi Tour', desc: 'Arrive at Kochi airport, transfer to hotel. Visit Chinese Fishing Nets, St. Francis Church and Mattancherry Palace.', placeName: 'Fort Kochi', photo: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800&q=80', meals: ['Breakfast', 'Dinner'], stay: 'Kochi Heritage Hotel' },
        { day: 2, title: 'Drive to Munnar Tea Gardens', desc: 'Scenic drive through waterfalls and tea plantations. Afternoon visit to Tea Museum and Attukad Waterfalls.', placeName: 'Munnar Tea Gardens', photo: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800&q=80', meals: ['Breakfast', 'Lunch', 'Dinner'], stay: 'Munnar Valley Resort' },
        { day: 3, title: 'Eravikulam National Park & Lake Anayirankal', desc: 'Morning safari in Eravikulam, spot Nilgiri Tahr, speed boating in Anayirankal Dam.', placeName: 'Eravikulam Park', photo: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80', meals: ['Breakfast', 'Dinner'], stay: 'Munnar Valley Resort' },
        { day: 4, title: 'Alleppey Luxury Houseboat Cruise', desc: 'Board private luxury houseboat. Cruise along Vembanad Lake through quiet canals with traditional Karimeen lunch.', placeName: 'Alleppey Backwaters', photo: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80', meals: ['Breakfast', 'Lunch', 'Dinner'], stay: 'Luxury Alleppey Houseboat' },
        { day: 5, title: 'Kochi Return & Departure', desc: 'Morning breakfast on houseboat, souvenir shopping, airport transfer for departure.', placeName: 'Kochi Airport', photo: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', meals: ['Breakfast'], stay: '-' }
      ],
      inclusions: ['4-Star Hotel & Houseboat Stay', 'All Daily Meals & Traditional Kerala Feast', 'AC Vehicle for all transfers', 'Boating & Park Entry Tickets', 'English/Hindi Speaking Guide'],
      exclusions: ['Airfare/Train to Kochi', 'Personal shopping & tipping', 'GST 5%']
    }
  ]);

  const [newTripPlanForm, setNewTripPlanForm] = useState({
    title: '',
    destination: 'Kerala',
    type: 'Nature',
    price: '22500',
    capacity: '12',
    dates: 'Nov 20 - Nov 25, 2026',
    img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80',
    overview: 'Complete guided trip package with luxury stay, all meals, and private transport.',
    costBreakdown: {
      stay: '8000',
      travel: '5000',
      food: '4500',
      activities: '4000',
      taxes: '1000'
    },
    itinerary: [
      { day: 1, title: 'Arrival & Welcome Dinner', desc: 'Airport pickup, hotel check-in and evening welcome dinner.', placeName: 'City Center', photo: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', meals: ['Breakfast', 'Dinner'], stay: 'Grand Heritage Resort' },
      { day: 2, title: 'Full Day Sightseeing & Place Photos', desc: 'Guided tour of historical monuments, local markets and scenic viewpoints.', placeName: 'Scenic Viewpoint', photo: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80', meals: ['Breakfast', 'Lunch', 'Dinner'], stay: 'Grand Heritage Resort' },
      { day: 3, title: 'Nature Safari & Departure', desc: 'Morning nature walk, souvenir shopping and airport transfer.', placeName: 'Nature Park', photo: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80', meals: ['Breakfast'], stay: '-' }
    ],
    inclusions: '4-Star Hotel Stay, Daily Breakfast & Dinner, AC Transport, Entry Tickets, Tour Guide',
    exclusions: 'Personal Shopping, Flight/Train fare to destination, GST 5%'
  });
  const [agencyBookingsList, setAgencyBookingsList] = useState([
    { id: 101, name: 'Vikram Singh', destination: 'Goa, India', date: 'April 12, 2026', people: 4, price: '85,000', status: 'Confirmed', bookedAt: '2 days ago', requirements: 'Beachfront villa' },
    { id: 102, name: 'Anita Desai', destination: 'Kerala, India', date: 'May 05, 2026', people: 2, price: '60,000', status: 'Completed', bookedAt: '1 month ago', requirements: 'Houseboat stay' }
  ]);
  const [travellerBookingsList, setTravellerBookingsList] = useState([
    { id: 1, destination: 'Goa 5D/4N', date: 'Oct 20 - Oct 25, 2026', people: 2, price: '36,000', status: 'Upcoming', img: 'goa', agency: 'Goa Travels' },
    { id: 2, destination: 'Manali Adventure', date: 'Jan 10 - Jan 15, 2026', people: 1, price: '15,000', status: 'Completed', img: 'manali', agency: 'Himalayan Explorers' }
  ]);
  const [agencyTransactions, setAgencyTransactions] = useState([
    { id: 'TRX-9823', date: '2026-04-05', amount: 85000, type: 'Booking Payment', client: 'Vikram Singh', status: 'Completed' },
    { id: 'TRX-9822', date: '2026-04-01', amount: 15000, type: 'Advance', client: 'Rahul Sharma', status: 'Pending' },
    { id: 'TRX-9821', date: '2026-03-28', amount: 60000, type: 'Booking Payment', client: 'Anita Desai', status: 'Completed' },
    { id: 'TRX-9820', date: '2026-03-15', amount: 120000, type: 'Booking Payment', client: 'John Doe', status: 'Completed' },
  ]);
  const [agencyPaymentMethods, setAgencyPaymentMethods] = useState([
    { id: 1, type: 'Bank Account', details: 'HDFC Bank **** 1234', bankName: 'HDFC Bank', accountName: 'Agency Name', accountNumber: '12345678901234', ifsc: 'HDFC0001234', isDefault: true },
    { id: 2, type: 'UPI', details: 'agency@upi', upiId: 'agency@upi', isDefault: false }
  ]);
  const [travellerPaymentMethods, setTravellerPaymentMethods] = useState([
    { id: 1, type: 'UPI / Payment App', paymentApp: 'Google Pay', upiId: 'shashwat@okaxis', details: 'Google Pay (shashwat@okaxis)', isDefault: true },
    { id: 2, type: 'Credit Card', cardHolder: 'Shashwat Kumar', cardNumber: '4532890123454242', expiry: '08/28', details: 'Shashwat Kumar · **** 4242', isDefault: false },
    { id: 3, type: 'UPI / Payment App', paymentApp: 'PhonePe', upiId: '9876543210@ybl', details: 'PhonePe (9876543210@ybl)', isDefault: false }
  ]);
  const [showAgencyPaymentModal, setShowAgencyPaymentModal] = useState(false);
  const [showTravellerPaymentModal, setShowTravellerPaymentModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [show2FAModal, setShow2FAModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingPaymentMethod, setEditingPaymentMethod] = useState<any>(null);
  const [paymentForm, setPaymentForm] = useState({ type: 'UPI / Payment App', paymentApp: 'Google Pay', upiId: '', cardHolder: '', cardNumber: '', expiry: '', cvv: '', netBankingBank: 'HDFC Bank', bankName: '', accountName: '', accountNumber: '', ifsc: '', isDefault: false, details: '' });

  const [checkoutPaymentType, setCheckoutPaymentType] = useState<'upi' | 'card' | 'netbanking' | 'wallet'>('upi');
  const [checkoutSavedMethodId, setCheckoutSavedMethodId] = useState<number | 'new'>(1);
  const [checkoutUpiApp, setCheckoutUpiApp] = useState<string>('Google Pay');
  const [checkoutUpiId, setCheckoutUpiId] = useState<string>('shashwat@okaxis');
  const [checkoutCard, setCheckoutCard] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [checkoutBank, setCheckoutBank] = useState<string>('HDFC Bank');
  const [checkoutWallet, setCheckoutWallet] = useState<string>('Paytm Wallet');

  const [agencyBookings, setAgencyBookings] = useState(28);
  const [agencyRevenue, setAgencyRevenue] = useState(420000);
  const [isEditingAgencyProfile, setIsEditingAgencyProfile] = useState(false);
  const [agencyEditForm, setAgencyEditForm] = useState(agencyProfile);
  const [showSendQuoteModal, setShowSendQuoteModal] = useState<number | null>(null);
  const [showTravellerProfile, setShowTravellerProfile] = useState<number | null>(null);
  const [showMessageModal, setShowMessageModal] = useState<number | null>(null);
  const [showRatingModal, setShowRatingModal] = useState<any>(null);
  const [showItineraryModal, setShowItineraryModal] = useState<any>(null);
  const [ratingForm, setRatingForm] = useState({ agencyRating: 0, agencyReview: '', fellowTravellerRating: 0, fellowTravellerReview: '' });
  const [messageForm, setMessageForm] = useState('');
  const [quoteForm, setQuoteForm] = useState({ price: '', details: '' });
  const [performanceMetric, setPerformanceMetric] = useState<'revenue' | 'bookings'>('revenue');
  const [revenueTimeframe, setRevenueTimeframe] = useState<'week' | 'month' | 'year'>('week');
  const [performanceData, setPerformanceData] = useState([
    { name: 'Mon', revenue: 45000, bookings: 3 },
    { name: 'Tue', revenue: 52000, bookings: 4 },
    { name: 'Wed', revenue: 38000, bookings: 2 },
    { name: 'Thu', revenue: 65000, bookings: 5 },
    { name: 'Fri', revenue: 85000, bookings: 7 },
    { name: 'Sat', revenue: 92000, bookings: 8 },
    { name: 'Sun', revenue: 43000, bookings: 3 },
  ]);
  const [userLocation, setUserLocation] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState(true);
  const [isEditingLocation, setIsEditingLocation] = useState(false);
  const [locationInput, setLocationInput] = useState("");
  const [activeTab, setActiveTab] = useState("home");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeProfileSection, setActiveProfileSection] = useState<'main' | 'bookings' | 'saved' | 'settings'>('main');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [selectedGroupTrip, setSelectedGroupTrip] = useState<any>(null);
  const [selectedTrip, setSelectedTrip] = useState<any>(null);
  const [selectedTripTab, setSelectedTripTab] = useState<'itinerary' | 'breakout' | 'inclusions'>('itinerary');
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);
  const [tripStatus, setTripStatus] = useState<'upcoming' | 'completed'>('upcoming');

  const navigateToTab = (tab: string) => {
    setSelectedTrip(null);
    setSelectedGroupTrip(null);
    setSelectedDestination(null);
    setActiveTab(tab);
  };

  const navigateAgencyTab = (tab: any) => {
    setSelectedTrip(null);
    setSelectedGroupTrip(null);
    setSelectedDestination(null);
    setAgencyDashboardTab(tab);
  };
  const [isCreatingGroup, setIsCreatingGroup] = useState(false);
  const [createGroupForm, setCreateGroupForm] = useState({ title: '', destination: '', startDate: '', endDate: '', date: '', duration: '', budget: '', maxMembers: '', description: '' });
  const [quoteRequested, setQuoteRequested] = useState(false);
  const [requestTab, setRequestTab] = useState<'new' | 'sent'>('new');
  const [openedRequest, setOpenedRequest] = useState<any>(null);
  const [selectedQuote, setSelectedQuote] = useState<any>(null);
  const [sentRequests, setSentRequests] = useState<any[]>([
    { 
      id: 1, 
      destination: 'Bali, Indonesia', 
      date: '2026-05-15', 
      people: 2, 
      budget: '₹40,000', 
      status: '3 Quotes Received', 
      timestamp: '2 days ago', 
      requirements: 'Ocean view, vegetarian food', 
      quotes: [
        { 
          agency: 'Bali Travel Experts', 
          price: '₹38,000', 
          rating: 4.8,
          inclusions: ['4 Nights Accommodation in 4-star hotel', 'Daily Breakfast', 'Airport Transfers', 'Ubud Full Day Tour', 'Tanah Lot Sunset Tour'],
          exclusions: ['Flights', 'Visa', 'Personal Expenses', 'Lunch & Dinner'],
          message: 'Hi! We have curated a special package for you that perfectly matches your requirements. The hotel selected has a beautiful ocean view and caters to vegetarian dietary needs.'
        }, 
        { 
          agency: 'Island Hoppers', 
          price: '₹42,000', 
          rating: 4.5,
          inclusions: ['4 Nights Accommodation in 5-star resort', 'Daily Breakfast & Dinner', 'Private Airport Transfers', 'Water Sports Package', 'Ubud Tour'],
          exclusions: ['Flights', 'Visa', 'Personal Expenses'],
          message: 'Hello! We upgraded your stay to a 5-star resort with premium ocean view rooms. We also included dinner in the package to make it hassle-free for you.'
        }
      ] 
    },
    { id: 2, destination: 'Maldives', date: '2026-06-10', people: 2, budget: '₹1,00,000', status: 'Pending', timestamp: 'Just now', requirements: 'Water villa', quotes: [] }
  ]);
  const [requestForm, setRequestForm] = useState({ destination: '', date: '', people: '', budget: '', requirements: '' });
  const [ratings, setRatings] = useState<any>({});
  const [userProfile, setUserProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+91 98765 43210',
    bio: 'Avid traveler and photography enthusiast. Looking forward to exploring new cultures and meeting like-minded people on group trips!',
    age: '28',
    gender: 'Male',
    emergencyContact: '+91 98765 00000',
    dietary: 'Vegetarian',
    idVerified: true,
    profileImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
  });
  const [editForm, setEditForm] = useState(userProfile);

  useEffect(() => {
    if (showBookingModal) {
      setBookingForm(prev => ({
        ...prev,
        name: userProfile.name,
        email: userProfile.email,
        phone: userProfile.phone
      }));
    }
  }, [showBookingModal, userProfile]);

  useEffect(() => {
    if (showJoinModal) {
      setJoinForm(prev => {
        const newTravelers = [...prev.travelers];
        if (newTravelers.length > 0) {
          newTravelers[0] = {
            ...newTravelers[0],
            name: userProfile.name,
            age: userProfile.age || '',
            gender: userProfile.gender || '',
            photo: userProfile.profileImage || null
          };
        }
        return { ...prev, travelers: newTravelers };
      });
    }
  }, [showJoinModal, userProfile]);


  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditForm({ ...editForm, profileImage: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const renderAgencyDashboard = () => {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-slate-50 to-teal-50 pb-24 md:pb-0 font-sans text-gray-900 relative overflow-x-clip">
        <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-rose-200/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-teal-200/40 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
        <div className="fixed top-1/2 left-1/2 w-[800px] h-[800px] bg-indigo-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        {/* Header */}
        <header className="bg-white/70 backdrop-blur-xl border-b border-white/50 fixed top-0 left-0 right-0 z-40 shadow-sm">
          <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8 py-3 md:h-20 flex justify-between items-center">
            <div className="flex items-center gap-2 md:gap-3 -ml-2 md:-ml-4">
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 md:w-8 md:h-8 text-rose-600 flex-shrink-0">
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
                      <path d="M50 90C50 90 20 60 20 35C20 18.4315 33.4315 5 50 5C66.5685 5 80 18.4315 80 35C80 60 50 90 50 90Z" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M35 35L65 25L55 55L48 42L35 35Z" fill="currentColor" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M48 42L45 52L51 47" fill="currentColor" />
                    </svg>
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold text-rose-600 tracking-tight leading-none">TripMate</h1>
                </div>
                <div className="flex items-center gap-1 mt-1 ml-3 text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-widest">
                  <Briefcase className="w-3 h-3" /> Agency Portal
                </div>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-3 lg:gap-4 text-xs font-medium text-gray-600 flex-1 justify-end mr-4 lg:mr-8 ml-4">
              <button 
                onClick={() => navigateAgencyTab('overview')} 
                className={`transition-colors flex items-center gap-1.5 ${agencyDashboardTab === 'overview' ? 'text-rose-600' : 'hover:text-gray-900'}`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" /> Overview
              </button>
              <button 
                onClick={() => navigateAgencyTab('requests')} 
                className={`transition-colors flex items-center gap-1.5 relative ${agencyDashboardTab === 'requests' ? 'text-rose-600' : 'hover:text-gray-900'}`}
              >
                <MessageSquare className="w-3.5 h-3.5" /> Requests
                <span className="absolute -top-1 -right-1.5 w-1.5 h-1.5 bg-rose-600 rounded-full"></span>
              </button>
              <button 
                onClick={() => navigateAgencyTab('quotes')} 
                className={`transition-colors flex items-center gap-1.5 ml-1 ${agencyDashboardTab === 'quotes' ? 'text-rose-600' : 'hover:text-gray-900'}`}
              >
                <FileText className="w-3.5 h-3.5 -mr-0.5 translate-x-1" />Sent Quotes
              </button>
              <button 
                onClick={() => navigateAgencyTab('bookings')} 
                className={`transition-colors flex items-center gap-1.5 ${agencyDashboardTab === 'bookings' ? 'text-rose-600' : 'hover:text-gray-900'}`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Bookings
              </button>
              <button 
                onClick={() => navigateAgencyTab('revenue')} 
                className={`transition-colors flex items-center gap-1.5 ${agencyDashboardTab === 'revenue' ? 'text-rose-600' : 'hover:text-gray-900'}`}
              >
                <TrendingUp className="w-3.5 h-3.5" /> Revenue
              </button>
            </nav>

            <div className="flex items-center gap-2 md:gap-4">
              <button 
                onClick={() => {
                  setSelectedTrip(null);
                  setSelectedGroupTrip(null);
                  setSelectedDestination(null);
                  setUserRole('traveller');
                  setIsLoggedIn(true);
                }}
                className="bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 px-3.5 py-2 rounded-full font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer"
              >
                <User className="w-4 h-4" /> Switch to Traveller
              </button>
              <button 
                onClick={() => navigateAgencyTab('profile')}
                className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-full font-bold transition-colors ${agencyDashboardTab === 'profile' ? 'bg-rose-50 text-rose-600' : 'hover:bg-white/50 hover:backdrop-blur-md hover:shadow-sm transition-all text-gray-700'}`}
              >
                {agencyProfile.logo ? (
                  <img src={agencyProfile.logo} alt="Agency" className="w-6 h-6 rounded-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <Building2 className="w-5 h-5" />
                )}
                <span>{agencyProfile.name ? agencyProfile.name.split(' ')[0] : 'Agency'}</span>
              </button>
              <button 
                onClick={() => {
                  setIsLoggedIn(false);
                  setUserRole(null);
                  setShowLogin(true);
                }}
                className="p-2 text-gray-400 hover:text-rose-600 transition-colors cursor-pointer"
                title="Logout"
              >
                <LogOut className="w-6 h-6" />
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 pb-8 pt-20 md:pt-24">
          {selectedTrip ? (
            <div className="max-w-4xl mx-auto">
              <button onClick={() => setSelectedTrip(null)} className="text-gray-500 hover:text-gray-900 mb-6 flex items-center gap-2 font-medium cursor-pointer">
                &larr; Back to Agency Dashboard
              </button>

              <div className="bg-white/90 backdrop-blur-xl border border-white/60 shadow-lg rounded-[2.5rem] overflow-hidden mb-8">
                {/* Hero Image */}
                <div className="h-64 md:h-80 bg-gray-200 relative">
                  <img src={getImageUrl(selectedTrip.img)} alt={selectedTrip.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-black/70 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-xs font-extrabold shadow-sm">
                      📍 {selectedTrip.destination}
                    </span>
                    <span className="bg-rose-600 text-white px-3.5 py-1.5 rounded-full text-xs font-extrabold shadow-sm">
                      {selectedTrip.type || 'Group Trip'}
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  {/* Header info */}
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6 gap-4 border-b border-gray-100 pb-6">
                    <div>
                      <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-2">{selectedTrip.title}</h2>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-gray-600">
                        <span className="flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                          <ShieldCheck className="w-4 h-4 text-emerald-600" /> Published Package
                        </span>
                        <span className="flex items-center gap-1 text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                          <Calendar className="w-4 h-4 text-rose-500" /> {selectedTrip.dates || 'Upcoming Dates'}
                        </span>
                        <span className="flex items-center gap-1 text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                          <Users className="w-4 h-4 text-indigo-500" /> {selectedTrip.capacity || 12} Seats Capacity
                        </span>
                      </div>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-left md:text-right shrink-0">
                      <div className="text-2xl md:text-3xl font-black text-rose-600">{selectedTrip.price}</div>
                      <div className="text-xs text-gray-500 font-bold">per person (All-Inclusive)</div>
                    </div>
                  </div>

                  {/* Agency Profile Info */}
                  <div className="flex items-center justify-between p-4 bg-slate-50/80 rounded-2xl border border-slate-100 mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-extrabold text-sm border border-rose-200">
                        {agencyProfile.name[0]}
                      </div>
                      <div>
                        <div className="text-[11px] text-gray-500 font-medium">Organized & Managed By</div>
                        <div className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                          {agencyProfile.name}
                          <span className="flex items-center text-amber-600 text-xs font-extrabold bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60">
                            <Star className="w-3.5 h-3.5 fill-current text-amber-500" /> 4.9
                          </span>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => setSelectedTrip(null)} className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer shadow-2xs">
                      Dashboard
                    </button>
                  </div>

                  {/* Overview */}
                  <div className="mb-8">
                    <h3 className="text-base font-bold text-gray-900 mb-2">Package Overview</h3>
                    <p className="text-gray-600 text-sm leading-relaxed font-medium">{selectedTrip.overview}</p>
                  </div>

                  {/* Segmented Control Tabs for Itinerary, Money Breakout, Inclusions */}
                  <div className="mb-8 bg-slate-100/80 p-1.5 rounded-2xl flex flex-wrap sm:flex-nowrap gap-1 border border-slate-200/60">
                    <button
                      onClick={() => setSelectedTripTab('itinerary')}
                      className={`flex-1 py-3 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        selectedTripTab === 'itinerary'
                          ? 'bg-white text-rose-600 shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <Camera className="w-4 h-4 text-rose-600" /> Day-by-Day Itinerary ({selectedTrip.itinerary?.length || 0} Days)
                    </button>

                    <button
                      onClick={() => setSelectedTripTab('breakout')}
                      className={`flex-1 py-3 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        selectedTripTab === 'breakout'
                          ? 'bg-white text-emerald-600 shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <Coins className="w-4 h-4 text-emerald-600" /> Money Split & Breakout
                    </button>

                    <button
                      onClick={() => setSelectedTripTab('inclusions')}
                      className={`flex-1 py-3 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        selectedTripTab === 'inclusions'
                          ? 'bg-white text-indigo-600 shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4 text-indigo-600" /> Inclusions & Exclusions
                    </button>
                  </div>

                  {/* TAB 1: Day-by-Day Itinerary */}
                  {selectedTripTab === 'itinerary' && (
                    <div className="mb-8 relative p-2 sm:p-6 rounded-3xl bg-slate-50/50 border border-slate-100 overflow-hidden">
                      <div className="flex justify-between items-center mb-6 px-2">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                          <Camera className="w-5 h-5 text-rose-600" /> Day-by-Day Itinerary ({selectedTrip.itinerary?.length || 0} Days)
                        </h3>
                        <span className="text-xs text-rose-700 bg-rose-50 font-bold px-3 py-1 rounded-full border border-rose-100">
                          {selectedTrip.itinerary?.length || 0} Scheduled Days
                        </span>
                      </div>

                      <div className="space-y-8 relative z-10 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-rose-400 before:via-rose-300 before:to-indigo-300">
                        {selectedTrip.itinerary && selectedTrip.itinerary.map((day: any, index: number) => (
                          <div key={day.day || index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                            
                            {/* Day Number Center Badge */}
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-gradient-to-br from-rose-500 to-rose-600 text-white font-extrabold text-sm shadow-md shrink-0 z-10 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-transform duration-300 group-hover:scale-110">
                              {day.day}
                            </div>

                            {/* Card Content Box */}
                            <div className="w-[calc(100%-3.5rem)] md:w-[calc(50%-2.5rem)] bg-white/90 backdrop-blur-xl p-5 rounded-2xl border border-slate-200/80 shadow-sm group-hover:shadow-md transition-all duration-300">
                              
                              {/* Header Row with Title + Spot Badge + SMALL PHOTO THUMBNAIL beside name */}
                              <div className="flex items-start justify-between gap-3 border-b border-gray-100 pb-3 mb-3">
                                <div className="space-y-1.5 flex-1 min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="bg-rose-50 text-rose-700 border border-rose-200/80 font-bold text-[11px] px-2.5 py-0.5 rounded-full">
                                      Day {day.day}
                                    </span>
                                    {day.placeName && (
                                      <span className="text-[11px] font-bold text-gray-700 bg-gray-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                                        <MapPin className="w-3 h-3 text-rose-500" /> Spot: {day.placeName}
                                      </span>
                                    )}
                                  </div>
                                  <h4 className="text-base font-extrabold text-gray-900 leading-snug">{day.title}</h4>
                                </div>

                                {/* Small photo thumbnail beside the name */}
                                {(day.photo || day.placeName) && (
                                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 border border-slate-200 shadow-sm relative group/img bg-slate-100">
                                    <img 
                                      src={getImageUrl(day.photo || day.placeName)} 
                                      alt={day.title} 
                                      className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-500" 
                                      referrerPolicy="no-referrer" 
                                    />
                                  </div>
                                )}
                              </div>

                              <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-medium mb-3">{day.desc}</p>

                              {/* Meals & Stay */}
                              <div className="pt-2.5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                                {day.meals && day.meals.length > 0 && (
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span className="font-extrabold text-gray-400 text-[10px] uppercase tracking-wider">Meals:</span>
                                    {day.meals.map((m: string, mi: number) => (
                                      <span key={mi} className="px-2 py-0.5 bg-amber-50 text-amber-900 border border-amber-200/80 text-[11px] rounded-md font-bold">
                                        {m === 'Breakfast' ? '☕ B' : m === 'Lunch' ? '🍱 L' : m === 'Dinner' ? '🍲 D' : m}
                                      </span>
                                    ))}
                                  </div>
                                )}
                                {day.stay && day.stay !== '-' && (
                                  <div className="text-indigo-700 font-bold text-[11px] flex items-center gap-1 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-100">
                                    <Building2 className="w-3.5 h-3.5 text-indigo-600" /> {day.stay}
                                  </div>
                                )}
                              </div>

                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 2: Cost Breakout & Transparent Money Split */}
                  {selectedTripTab === 'breakout' && (
                    <div className="mb-8">
                      <div className="flex justify-between items-center mb-6">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <Coins className="w-5 h-5 text-emerald-600" /> Transparent Itemized Money Split
                          </h3>
                          <p className="text-xs text-gray-500 mt-1">Detailed cost declaration per traveller — zero hidden fees guaranteed.</p>
                        </div>
                        <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full border border-emerald-200">
                          100% Verified Split
                        </span>
                      </div>

                      <div className="bg-emerald-50/50 p-6 rounded-3xl border border-emerald-100 space-y-4">
                        <div className="grid grid-cols-1 gap-3">
                          {selectedTrip.costBreakdown && selectedTrip.costBreakdown.map((item: any, index: number) => (
                            <div key={index} className="bg-white p-4 rounded-2xl border border-emerald-100 flex justify-between items-center text-sm shadow-2xs">
                              <span className="flex items-center gap-2.5 font-bold text-gray-800">
                                <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-base">
                                  {item.item.includes('Accommodation') || item.item.includes('Stay') ? '🏨' :
                                   item.item.includes('Transport') || item.item.includes('Transfers') ? '🚌' :
                                   item.item.includes('Food') || item.item.includes('Meals') ? '🍽️' :
                                   item.item.includes('Activities') || item.item.includes('Sightseeing') ? '🎡' : '🛡️'}
                                </span>
                                {item.item}
                              </span>
                              <span className="font-extrabold text-emerald-700 text-base">{item.cost}</span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-4 mt-2 border-t-2 border-emerald-200/80 flex justify-between items-center font-black text-gray-900 text-xl px-2">
                          <span>Total Package Price</span>
                          <span className="text-rose-600">{selectedTrip.price}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 3: Inclusions & Exclusions */}
                  {selectedTripTab === 'inclusions' && (
                    <div className="mb-8">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                          <ShieldCheck className="w-5 h-5 text-emerald-600" /> Package Inclusions & Exclusions
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {selectedTrip.inclusions && (
                          <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-3xl p-6">
                            <h4 className="font-extrabold text-emerald-900 text-sm mb-4 flex items-center gap-2">
                              <CheckCircle2 className="w-5 h-5 text-emerald-600" /> What's Included:
                            </h4>
                            <ul className="space-y-3 text-xs text-emerald-950 font-semibold">
                              {(Array.isArray(selectedTrip.inclusions) ? selectedTrip.inclusions : selectedTrip.inclusions.split(',')).map((inc: string, i: number) => (
                                <li key={i} className="flex items-start gap-2.5 bg-white/80 p-2.5 rounded-xl border border-emerald-100">
                                  <span className="text-emerald-600 font-extrabold text-sm">✓</span> {inc.trim()}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {selectedTrip.exclusions && (
                          <div className="bg-rose-50/70 border border-rose-200/80 rounded-3xl p-6">
                            <h4 className="font-extrabold text-rose-900 text-sm mb-4 flex items-center gap-2">
                              <XCircle className="w-5 h-5 text-rose-600" /> What's Excluded:
                            </h4>
                            <ul className="space-y-3 text-xs text-rose-950 font-semibold">
                              {(Array.isArray(selectedTrip.exclusions) ? selectedTrip.exclusions : selectedTrip.exclusions.split(',')).map((exc: string, i: number) => (
                                <li key={i} className="flex items-start gap-2.5 bg-white/80 p-2.5 rounded-xl border border-rose-100">
                                  <span className="text-rose-500 font-extrabold text-sm">✕</span> {exc.trim()}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Bottom Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 border-t border-gray-100 pt-6">
                    <button
                      onClick={() => setSelectedTrip(null)}
                      className="flex-1 bg-gradient-to-r from-rose-600 to-rose-500 text-white py-4 px-6 rounded-2xl font-bold hover:from-rose-700 hover:to-rose-600 transition-all shadow-lg shadow-rose-500/20 cursor-pointer flex items-center justify-center gap-2 text-base"
                    >
                      &larr; Back to Dashboard
                    </button>
                    <button
                      onClick={() => {
                        if(window.confirm("Are you sure you want to unpublish this trip plan?")) {
                          setPublishedAgencyTrips(publishedAgencyTrips.filter(t => t.id !== selectedTrip.id));
                          setSelectedTrip(null);
                        }
                      }}
                      className="py-4 px-6 border border-red-200 text-red-600 hover:bg-red-50 rounded-2xl font-bold transition-all cursor-pointer text-base flex items-center justify-center gap-2"
                    >
                      <Trash2 className="w-5 h-5" /> Unpublish Package
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
          {agencyDashboardTab === 'overview' && (
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-black text-gray-900 tracking-tight">Dashboard</h2>
                  <p className="text-gray-500 font-medium">Welcome back, {agencyProfile.name}.</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 px-4 py-2 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-2 relative cursor-pointer hover:border-rose-200 transition-colors">
                    <Calendar className="w-4 h-4 text-rose-600" />
                    <input 
                      type="month"
                      value={dashboardMonth}
                      onClick={(e) => {
                        try {
                          if ('showPicker' in HTMLInputElement.prototype) {
                            (e.target as HTMLInputElement).showPicker();
                          }
                        } catch (err) {}
                      }}
                      onChange={(e) => {
                        if (e.target.value) {
                          setDashboardMonth(e.target.value);
                        }
                      }}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <span className="text-sm font-bold text-gray-700 pointer-events-none">
                      {dashboardMonth ? new Date(parseInt(dashboardMonth.split('-')[0]), parseInt(dashboardMonth.split('-')[1]) - 1).toLocaleString('default', { month: 'long', year: 'numeric' }) : ''}
                    </span>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {[
                  { label: 'New Requests', value: agencyRequests.length.toString(), icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-50', tab: 'requests' },
                  { label: 'Quotes Sent', value: agencyQuotes.length.toString(), icon: FileText, color: 'text-rose-600', bg: 'bg-rose-50', tab: 'quotes' },
                  { label: 'Bookings', value: agencyBookings.toString(), icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50', tab: 'bookings' },
                  { label: 'Revenue', value: `₹${(agencyRevenue / 100000).toFixed(1)}L`, icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-50', tab: 'revenue' },
                ].map((stat, i) => (
                  <motion.div 
                    key={i}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => setAgencyDashboardTab(stat.tab as any)}
                    className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 p-6 rounded-[2rem] shadow-sm border border-gray-100 cursor-pointer hover:border-rose-200 hover:shadow-md transition-all group"
                  >
                    <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <p className="text-[10px] font-black text-gray-400 mb-1 uppercase tracking-widest">{stat.label}</p>
                    <h3 className="text-2xl font-black text-gray-900">{stat.value}</h3>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Requests */}
                <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                  <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                    <h3 className="text-xl font-black text-gray-900">Recent Requests</h3>
                    <button onClick={() => setAgencyDashboardTab('requests')} className="text-rose-600 font-bold text-sm hover:underline">View All</button>
                  </div>
                  <div className="divide-y divide-gray-50">
                    {agencyRequests.slice(0, 3).map((req, i) => (
                      <div key={i} onClick={() => setAgencyDashboardTab('requests')} className="p-6 flex items-center justify-between hover:bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 transition-colors cursor-pointer">
                        <div className="flex items-center gap-4">
                          <img src={getImageUrl(req.name)} alt={req.name} className="w-12 h-12 rounded-2xl object-cover shadow-sm border border-gray-100" />
                          <div>
                            <h4 className="font-bold text-gray-900">{req.name}</h4>
                            <p className="text-xs text-gray-500 font-medium">{req.destination} • {req.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-gray-900">{req.budget}</p>
                          <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                            req.status === 'New' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'
                          }`}>
                            {req.status}
                          </span>
                        </div>
                      </div>
                    ))}
                    {agencyRequests.length === 0 && (
                      <div className="p-6 text-center text-gray-500 font-medium">No recent requests</div>
                    )}
                  </div>
                </div>

                {/* Performance Chart */}
                <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-[2rem] shadow-sm border border-gray-100 p-8 flex flex-col">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                    <div>
                      <h3 className="text-xl font-black text-gray-900">Performance</h3>
                      <p className="text-sm text-gray-500 font-medium mt-1">
                        {performanceMetric === 'revenue' ? 'Total Revenue: ₹4.2L' : 'Total Bookings: 28'}
                        <span className="text-green-500 ml-2 font-bold">+12.5%</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2 bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 p-1 rounded-xl self-start sm:self-auto">
                      <button 
                        onClick={() => setPerformanceMetric('revenue')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${performanceMetric === 'revenue' ? 'bg-white/80 backdrop-blur-md text-gray-900 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-white/60' : 'text-gray-500 hover:text-gray-700'}`}
                      >
                        Revenue
                      </button>
                      <button 
                        onClick={() => setPerformanceMetric('bookings')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${performanceMetric === 'bookings' ? 'bg-white/80 backdrop-blur-md text-gray-900 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-white/60' : 'text-gray-500 hover:text-gray-700'}`}
                      >
                        Bookings
                      </button>
                    </div>
                  </div>
                  
                  <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={performanceMetric === 'revenue' ? '#f43f5e' : '#10b981'} stopOpacity={0.3}/>
                            <stop offset="95%" stopColor={performanceMetric === 'revenue' ? '#f43f5e' : '#10b981'} stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                        <XAxis 
                          dataKey="name" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fontSize: 12, fill: '#9ca3af', fontWeight: 600 }} 
                          dy={10}
                        />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fontSize: 12, fill: '#9ca3af', fontWeight: 600 }}
                          tickFormatter={(value) => performanceMetric === 'revenue' ? `₹${value/1000}k` : value}
                        />
                        <Tooltip 
                          contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                          formatter={(value: number) => [performanceMetric === 'revenue' ? `₹${value.toLocaleString()}` : value, performanceMetric === 'revenue' ? 'Revenue' : 'Bookings']}
                        />
                        <Area 
                          type="monotone" 
                          dataKey={performanceMetric} 
                          stroke={performanceMetric === 'revenue' ? '#f43f5e' : '#10b981'} 
                          strokeWidth={3}
                          fillOpacity={1} 
                          fill="url(#colorMetric)" 
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {agencyDashboardTab === 'requests' && (
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">Traveller Requests</h2>
                <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
                  {['All', 'New', 'In Progress'].map(filter => (
                    <button
                      key={filter}
                      onClick={() => setRequestFilter(filter)}
                      className={`px-4 py-2 rounded-full font-bold text-sm whitespace-nowrap transition-colors ${
                        requestFilter === filter 
                          ? 'bg-gray-900 text-white' 
                          : 'bg-white/80 backdrop-blur-md text-gray-600 hover:bg-white/50 hover:backdrop-blur-md hover:shadow-sm transition-all border border-gray-200'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>
              
              {agencyRequests.filter(req => requestFilter === 'All' || req.status === requestFilter).length === 0 ? (
                <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-[2.5rem] border border-gray-100 p-12 text-center">
                  <div className="w-20 h-20 bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 text-gray-300 rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <MessageSquare className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No requests found</h3>
                  <p className="text-gray-500 max-w-xs mx-auto">There are no requests matching your current filter.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6">
                  {agencyRequests.filter(req => requestFilter === 'All' || req.status === requestFilter).map((req) => (
                  <div key={req.id} className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 p-8 rounded-[2.5rem] shadow-sm border border-gray-100 hover:border-rose-200 transition-all group">
                    <div className="flex flex-col md:flex-row justify-between gap-6 mb-8">
                      <div className="flex items-center gap-5">
                        <img src={getImageUrl(req.name)} alt={req.name} className="w-16 h-16 rounded-[1.5rem] object-cover shadow-sm border border-rose-100 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setShowTravellerProfile(req.id)} title="View Traveller Profile" />
                        <div>
                          <div className="flex items-center gap-3">
                            <h3 
                              className="text-2xl font-black text-gray-900 tracking-tight cursor-pointer hover:text-rose-600 transition-colors"
                              onClick={() => setShowTravellerProfile(req.id)}
                            >
                              {req.name}
                            </h3>
                            <button 
                              onClick={() => {
                                const newStatus = req.status === 'New' ? 'In Progress' : 'New';
                                setAgencyRequests(agencyRequests.map(r => r.id === req.id ? { ...r, status: newStatus } : r));
                              }}
                              className={`text-[10px] font-black uppercase px-2 py-1 rounded-full cursor-pointer hover:opacity-80 transition-opacity ${
                                req.status === 'New' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'
                              }`}
                              title="Click to toggle status"
                            >
                              {req.status}
                            </button>
                          </div>
                          <p className="text-gray-500 flex items-center gap-1.5 text-sm font-medium mt-1">
                            <Clock className="w-4 h-4" /> Requested {req.timestamp}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <button 
                          onClick={() => setShowMessageModal(req.id)}
                          className="flex-1 md:flex-none px-6 py-4 bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 text-gray-700 rounded-2xl font-bold hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
                        >
                          <MessageSquare className="w-5 h-5" />
                          <span className="hidden md:inline">Message</span>
                        </button>
                        <button 
                          onClick={() => setShowSendQuoteModal(req.id)}
                          className="flex-1 md:flex-none px-8 py-4 bg-rose-600 text-white rounded-2xl font-black hover:bg-rose-700 transition-all shadow-lg shadow-rose-200 active:scale-95"
                        >
                          Send Quote
                        </button>
                        <button 
                          onClick={() => setAgencyRequests(agencyRequests.filter(r => r.id !== req.id))}
                          className="w-14 h-14 bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 text-gray-400 rounded-2xl flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-all"
                          title="Delete Request"
                        >
                          <Trash2 className="w-6 h-6" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/50 rounded-3xl border border-gray-100">
                      <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase mb-2 tracking-widest">Destination</p>
                        <p className="font-bold text-gray-900 flex items-center gap-2"><MapPin className="w-4 h-4 text-rose-500" /> {req.destination}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase mb-2 tracking-widest">Date</p>
                        <p className="font-bold text-gray-900 flex items-center gap-2"><Calendar className="w-4 h-4 text-rose-500" /> {req.date}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase mb-2 tracking-widest">Travellers</p>
                        <p className="font-bold text-gray-900 flex items-center gap-2"><Users className="w-4 h-4 text-rose-500" /> {req.people} People</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase mb-2 tracking-widest">Budget</p>
                        <p className="font-bold text-rose-600 text-lg">{req.budget}</p>
                      </div>
                    </div>

                    <div className="mt-6 px-2">
                      <p className="text-[10px] font-black text-gray-400 uppercase mb-2 tracking-widest">Special Requirements</p>
                      <p className="text-gray-700 font-medium italic leading-relaxed">"{req.requirements}"</p>
                    </div>
                  </div>
                ))}
              </div>
              )}
            </div>
          )}

          {agencyDashboardTab === 'quotes' && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/60 backdrop-blur-xl border border-white/50 p-6 md:p-8 rounded-[2.5rem] shadow-sm">
                <div>
                  <h2 className="text-3xl font-black text-gray-900 tracking-tight">Sent Quotes & Published Packages</h2>
                  <p className="text-gray-500 font-medium text-sm mt-1">Manage 1-on-1 traveller quotes and publish open booking trip plans for all travellers on the platform.</p>
                </div>
                <button
                  onClick={() => setShowCreateTripModal(true)}
                  className="px-6 py-3.5 bg-gradient-to-r from-rose-600 to-rose-500 text-white rounded-2xl font-bold hover:from-rose-700 hover:to-rose-600 transition-all shadow-lg shadow-rose-500/20 flex items-center gap-2 cursor-pointer hover:-translate-y-0.5 shrink-0"
                >
                  <Plus className="w-5 h-5" />
                  Create & Publish Trip Plan
                </button>
              </div>

              {/* Sub-Tabs */}
              <div className="flex gap-3 p-1.5 bg-white/60 backdrop-blur-md rounded-2xl border border-white/50 w-fit">
                <button
                  onClick={() => setQuotesSectionTab('published_trips')}
                  className={`px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 cursor-pointer ${
                    quotesSectionTab === 'published_trips' ? 'bg-rose-600 text-white shadow-md shadow-rose-500/20' : 'text-gray-600 hover:text-gray-900 hover:bg-white/40'
                  }`}
                >
                  <Compass className="w-4 h-4" />
                  Published Trip Plans ({publishedAgencyTrips.length})
                </button>
                <button
                  onClick={() => setQuotesSectionTab('custom_quotes')}
                  className={`px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 cursor-pointer ${
                    quotesSectionTab === 'custom_quotes' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-600 hover:text-gray-900 hover:bg-white/40'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  Direct Sent Quotes ({agencyQuotes.length})
                </button>
              </div>

              {quotesSectionTab === 'published_trips' && (
                <div>
                  {publishedAgencyTrips.length === 0 ? (
                    <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-sm rounded-[2.5rem] border border-gray-100 p-12 text-center">
                      <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-3xl flex items-center justify-center mx-auto mb-6">
                        <Compass className="w-10 h-10" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">No Published Trip Plans Yet</h3>
                      <p className="text-gray-500 max-w-md mx-auto mb-6">Create comprehensive trip plans with day-by-day itinerary photos, place details, and itemized cost breakdowns that travellers can book directly!</p>
                      <button
                        onClick={() => setShowCreateTripModal(true)}
                        className="px-8 py-3.5 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 transition-colors shadow-lg shadow-rose-500/20"
                      >
                        + Create & Publish Trip Plan Now
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-6">
                      {publishedAgencyTrips.map((trip) => (
                        <div key={trip.id} className="bg-white/80 backdrop-blur-xl border border-white/60 shadow-sm hover:shadow-md transition-all rounded-[2rem] overflow-hidden border border-gray-100 p-6">
                          <div className="flex flex-col sm:flex-row gap-6">
                            <div className="w-full sm:w-64 h-48 rounded-2xl overflow-hidden relative shrink-0 shadow-sm bg-gray-100">
                              <img src={getImageUrl(trip.img)} alt={trip.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              <div className="absolute top-3 left-3 bg-rose-600 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
                                Public Package
                              </div>
                              <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                                <Users className="w-3 h-3 text-rose-400" /> {trip.capacity || 12} Seats Total
                              </div>
                            </div>

                            <div className="flex-1 flex flex-col justify-between">
                              <div>
                                <div className="flex flex-wrap justify-between items-start gap-3 mb-2">
                                  <div>
                                    <span className="text-xs font-extrabold text-rose-600 bg-rose-50 px-3 py-1 rounded-full uppercase tracking-wider">
                                      {trip.destination} • {trip.type}
                                    </span>
                                    <h3 className="text-xl font-bold text-gray-900 mt-2">{trip.title}</h3>
                                  </div>
                                  <div className="text-left sm:text-right">
                                    <div className="text-2xl font-black text-rose-600">{trip.price}</div>
                                    <div className="text-[11px] text-gray-500 font-medium">per person</div>
                                  </div>
                                </div>

                                <p className="text-gray-600 text-xs leading-relaxed mb-4 line-clamp-2">{trip.overview}</p>

                                <div className="flex flex-wrap items-center gap-2 mb-2 text-xs font-semibold text-gray-600">
                                  <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-lg flex items-center gap-1">
                                    <Calendar className="w-3.5 h-3.5 text-rose-500" /> {trip.dates || 'Upcoming Trip'}
                                  </span>
                                  <span className="bg-amber-50 text-amber-800 border border-amber-200/60 px-3 py-1 rounded-lg flex items-center gap-1">
                                    <Camera className="w-3.5 h-3.5 text-amber-600" /> {trip.itinerary?.length || 0}-Day Itinerary with Photos
                                  </span>
                                  <span className="bg-emerald-50 text-emerald-800 border border-emerald-200/60 px-3 py-1 rounded-lg flex items-center gap-1">
                                    <Coins className="w-3.5 h-3.5 text-emerald-600" /> Full Cost Breakout Included
                                  </span>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-3 pt-4 mt-2 border-t border-gray-100">
                                <button
                                  onClick={() => handleTripClick(trip)}
                                  className="px-5 py-2.5 bg-gradient-to-r from-rose-600 to-rose-500 text-white rounded-xl text-xs font-bold hover:from-rose-700 hover:to-rose-600 transition-all flex items-center gap-2 cursor-pointer shadow-md shadow-rose-500/20"
                                >
                                  <Eye className="w-4 h-4" /> View Details (Itinerary & Breakout)
                                </button>
                                <button
                                  onClick={() => {
                                    if(window.confirm("Are you sure you want to unpublish this trip plan?")) {
                                      setPublishedAgencyTrips(publishedAgencyTrips.filter(t => t.id !== trip.id));
                                    }
                                  }}
                                  className="px-4 py-2.5 bg-gray-100 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ml-auto"
                                >
                                  <Trash2 className="w-4 h-4" /> Unpublish
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {quotesSectionTab === 'custom_quotes' && (
                <div>
              {agencyQuotes.length === 0 ? (
                <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-[2.5rem] border border-gray-100 p-12 text-center">
                  <div className="w-20 h-20 bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 text-gray-300 rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <FileText className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No quotes sent yet</h3>
                  <p className="text-gray-500 max-w-xs mx-auto">Start responding to traveller requests to see your sent quotes here.</p>
                  <button 
                    onClick={() => setAgencyDashboardTab('requests')}
                    className="mt-8 px-8 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors"
                  >
                    View Requests
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6">
                  {agencyQuotes.map((quote, i) => (
                    <div key={i} className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 p-8 rounded-[2.5rem] shadow-sm border border-gray-100 hover:border-rose-200 transition-all group">
                      <div className="flex flex-col md:flex-row justify-between gap-6 mb-6">
                        <div className="flex items-center gap-5">
                          <img src={getImageUrl(quote.name)} alt={quote.name} className="w-16 h-16 rounded-[1.5rem] object-cover shadow-sm border border-blue-100 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setShowTravellerProfile(quote.id)} title="View Traveller Profile" />
                          <div>
                            <h3 
                              className="text-2xl font-black text-gray-900 tracking-tight cursor-pointer hover:text-rose-600 transition-colors"
                              onClick={() => setShowTravellerProfile(quote.id)}
                            >
                              {quote.name}
                            </h3>
                            <p className="text-gray-500 flex items-center gap-1.5 text-sm font-medium">
                              <MapPin className="w-4 h-4" /> {quote.destination}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-black text-gray-400 uppercase mb-1 tracking-widest">Proposed Price</p>
                          <p className="font-bold text-rose-600 text-2xl">₹{quote.quotePrice}</p>
                          <p className="text-xs text-gray-500 mt-1">Sent {quote.sentAt}</p>
                        </div>
                      </div>
                      <div className="p-6 bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/50 rounded-3xl border border-gray-100 mb-6">
                        <p className="text-[10px] font-black text-gray-400 uppercase mb-2 tracking-widest">Quote Details</p>
                        <p className="text-gray-700 font-medium leading-relaxed">{quote.quoteDetails}</p>
                      </div>
                      
                      {/* AI Price Analysis */}
                      <div className="bg-blue-50/50 rounded-2xl p-4 mb-6 border border-blue-100 flex items-start gap-3">
                        <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-blue-900 mb-1 flex items-center gap-2">
                            AI Price Analysis
                            <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] rounded-full uppercase tracking-wider font-bold">Fair Price</span>
                          </h4>
                          <p className="text-blue-800/80 text-xs leading-relaxed font-medium">
                            Based on current market rates and the requested amenities, your quote of ₹{quote.quotePrice} is highly competitive. It is 5% below the average market price for similar packages in {quote.destination}, making it very attractive to the traveller.
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button 
                          onClick={() => setShowMessageModal(quote.id)}
                          className="flex-1 md:flex-none px-6 py-3 bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
                        >
                          <MessageSquare className="w-4 h-4" /> Message
                        </button>
                        <button 
                          onClick={() => {
                            alert("Edit quote functionality would open the modal with pre-filled details.");
                          }}
                          className="flex-1 md:flex-none px-6 py-3 bg-blue-50 text-blue-600 rounded-xl font-bold hover:bg-blue-100 transition-all flex items-center justify-center gap-2"
                        >
                          <Edit className="w-4 h-4" /> Edit Quote
                        </button>
                        <button 
                          onClick={() => {
                            if(window.confirm("Are you sure you want to withdraw this quote?")) {
                              setAgencyQuotes(agencyQuotes.filter(q => q.id !== quote.id));
                            }
                          }}
                          className="flex-1 md:flex-none px-6 py-3 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 transition-all flex items-center justify-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" /> Withdraw
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              </div>
              )}
            </div>
          )}

          {agencyDashboardTab === 'bookings' && (
            <div className="space-y-8">
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">Bookings</h2>
              {agencyBookingsList.length === 0 ? (
                <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-[2.5rem] border border-gray-100 p-12 text-center">
                  <div className="w-20 h-20 bg-green-50 text-green-500 rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No bookings yet</h3>
                  <p className="text-gray-500 max-w-xs mx-auto">Your confirmed bookings will appear here. Keep sending quotes to get more bookings!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6">
                  {agencyBookingsList.map((booking) => (
                    <div key={booking.id} className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 p-8 rounded-[2.5rem] shadow-sm border border-gray-100 hover:border-green-200 transition-all group">
                      <div className="flex flex-col md:flex-row justify-between gap-6 mb-6">
                        <div className="flex items-center gap-5">
                          <img src={getImageUrl(booking.name)} alt={booking.name} className="w-16 h-16 rounded-[1.5rem] object-cover shadow-sm border border-green-100 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setShowTravellerProfile(booking.id)} title="View Traveller Profile" />
                          <div>
                            <h3 
                              className="text-2xl font-black text-gray-900 tracking-tight cursor-pointer hover:text-green-600 transition-colors"
                              onClick={() => setShowTravellerProfile(booking.id)}
                            >
                              {booking.name}
                            </h3>
                            <p className="text-gray-500 flex items-center gap-1.5 text-sm font-medium">
                              <MapPin className="w-4 h-4" /> {booking.destination}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-black text-gray-400 uppercase mb-1 tracking-widest">Total Paid</p>
                          <p className="font-bold text-green-600 text-2xl">₹{booking.price}</p>
                          <p className="text-xs text-gray-500 mt-1">Booked {booking.bookedAt}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/50 rounded-3xl border border-gray-100 mb-6">
                        <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase mb-2 tracking-widest">Date</p>
                          <p className="font-bold text-gray-900 flex items-center gap-2"><Calendar className="w-4 h-4 text-green-500" /> {booking.date}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase mb-2 tracking-widest">Travellers</p>
                          <p className="font-bold text-gray-900 flex items-center gap-2"><Users className="w-4 h-4 text-green-500" /> {booking.people} People</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase mb-2 tracking-widest">Status</p>
                          <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-full ${
                            booking.status === 'Confirmed' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                          }`}>
                            {booking.status}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button 
                          onClick={() => setShowMessageModal(booking.id)}
                          className="flex-1 md:flex-none px-6 py-3 bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
                        >
                          <MessageSquare className="w-4 h-4" /> Message
                        </button>
                        <button 
                          onClick={() => {
                            setShowItineraryModal(booking);
                          }}
                          className="flex-1 md:flex-none px-6 py-3 bg-green-50 text-green-600 rounded-xl font-bold hover:bg-green-100 transition-all flex items-center justify-center gap-2"
                        >
                          <Map className="w-4 h-4" /> View Itinerary
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {agencyDashboardTab === 'revenue' && (
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">Revenue & Earnings</h2>
                <button 
                  onClick={handleExportReport}
                  className="px-6 py-2.5 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-all flex items-center gap-2 shadow-lg shadow-gray-200"
                >
                  <Upload className="w-4 h-4 rotate-180" /> Export Report
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 p-5 md:p-8 rounded-3xl md:rounded-[2.5rem] shadow-sm border border-gray-100 cursor-pointer hover:border-rose-200 transition-colors" onClick={() => alert("Viewing detailed revenue breakdown")}>
                  <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-4">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Revenue</p>
                  <h3 className="text-3xl md:text-4xl font-black text-gray-900">₹4.2L</h3>
                  <p className="text-sm text-green-500 font-bold mt-2">+12.5% this month</p>
                </div>
                <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 p-5 md:p-8 rounded-3xl md:rounded-[2.5rem] shadow-sm border border-gray-100 cursor-pointer hover:border-blue-200 transition-colors" onClick={() => alert("Viewing pending payments")}>
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4">
                    <Clock className="w-6 h-6" />
                  </div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Pending Payments</p>
                  <h3 className="text-3xl md:text-4xl font-black text-gray-900">₹15k</h3>
                  <p className="text-sm text-gray-500 font-medium mt-2">From 1 booking</p>
                </div>
                <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 p-5 md:p-8 rounded-3xl md:rounded-[2.5rem] shadow-sm border border-gray-100 cursor-pointer hover:border-green-200 transition-colors" onClick={() => alert("Viewing completed payouts")}>
                  <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Completed Payouts</p>
                  <h3 className="text-3xl md:text-4xl font-black text-gray-900">₹3.8L</h3>
                  <p className="text-sm text-gray-500 font-medium mt-2">Successfully transferred</p>
                </div>
              </div>

              <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-3xl md:rounded-[2.5rem] shadow-sm border border-gray-100 p-5 md:p-8 flex flex-col">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                  <div>
                    <h3 className="text-xl font-black text-gray-900">Revenue Growth</h3>
                    <p className="text-sm text-gray-500 font-medium mt-1">
                      Total Revenue: ₹4.2L
                      <span className="text-green-500 ml-2 font-bold">+12.5%</span>
                    </p>
                  </div>
                  <div className="flex bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 p-1 rounded-xl">
                    <button 
                      onClick={() => setRevenueTimeframe('week')}
                      className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${revenueTimeframe === 'week' ? 'bg-white/80 backdrop-blur-md text-gray-900 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-white/60' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                      Week
                    </button>
                    <button 
                      onClick={() => setRevenueTimeframe('month')}
                      className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${revenueTimeframe === 'month' ? 'bg-white/80 backdrop-blur-md text-gray-900 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-white/60' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                      Month
                    </button>
                    <button 
                      onClick={() => setRevenueTimeframe('year')}
                      className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${revenueTimeframe === 'year' ? 'bg-white/80 backdrop-blur-md text-gray-900 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-white/60' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                      Year
                    </button>
                  </div>
                </div>
                
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fill: '#9ca3af', fontWeight: 600 }} 
                        dy={10}
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fill: '#9ca3af', fontWeight: 600 }}
                        tickFormatter={(value) => `₹${value/1000}k`}
                      />
                      <Tooltip 
                        contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Revenue']}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="revenue" 
                        stroke="#f43f5e" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorRevenue)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-50 flex justify-between items-center">
                  <h3 className="text-xl font-black text-gray-900">Recent Transactions</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/50">
                        <th className="p-4 pl-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Transaction ID</th>
                        <th className="p-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Date</th>
                        <th className="p-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Client</th>
                        <th className="p-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Type</th>
                        <th className="p-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Amount</th>
                        <th className="p-4 pr-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {agencyTransactions.map((trx) => (
                        <tr key={trx.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="p-4 pl-8 font-mono text-sm text-gray-500">{trx.id}</td>
                          <td className="p-4 text-sm font-medium text-gray-900">{trx.date}</td>
                          <td className="p-4 text-sm font-bold text-gray-900">{trx.client}</td>
                          <td className="p-4 text-sm font-medium text-gray-500">{trx.type}</td>
                          <td className="p-4 text-sm font-bold text-gray-900">₹{trx.amount.toLocaleString()}</td>
                          <td className="p-4 pr-8">
                            <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-full ${
                              trx.status === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                            }`}>
                              {trx.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {agencyDashboardTab === 'profile' && (
            <div className="max-w-4xl space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">Agency Profile</h2>
                <button 
                  onClick={() => {
                    setAgencyEditForm(agencyProfile);
                    setIsEditingAgencyProfile(true);
                  }}
                  className="px-6 py-2.5 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-all flex items-center gap-2 shadow-lg shadow-gray-200"
                >
                  <Edit className="w-4 h-4" /> Edit Profile
                </button>
              </div>

              <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-[2.5rem] shadow-sm border border-gray-100 p-6 md:p-10">
                <div className="flex flex-col md:flex-row gap-6 md:gap-10 items-center md:items-start text-center md:text-left">
                  <div 
                    className="w-32 h-32 md:w-40 md:h-40 bg-rose-50 rounded-full md:rounded-[2rem] flex items-center justify-center text-rose-600 relative group overflow-hidden border-2 border-rose-100 shadow-inner cursor-pointer flex-shrink-0"
                    onClick={() => {
                      setAgencyEditForm(agencyProfile);
                      setIsEditingAgencyProfile(true);
                    }}
                  >
                    {agencyProfile.logo ? (
                      <img src={agencyProfile.logo} alt="Agency Office" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <Building2 className="w-12 h-12 md:w-16 md:h-16" />
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Camera className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 space-y-4 md:space-y-6">
                    <div>
                      <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                        <h3 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">{agencyProfile.name}</h3>
                        <ShieldCheck className="w-6 h-6 md:w-7 md:h-7 text-blue-500 flex-shrink-0" />
                      </div>
                      <p className="text-base md:text-lg text-gray-500 font-bold flex items-center justify-center md:justify-start gap-2"><MapPin className="w-4 h-4 md:w-5 md:h-5 text-rose-500" /> {agencyProfile.location}</p>
                    </div>
                    <p className="text-gray-600 font-medium leading-relaxed text-base md:text-lg">{agencyProfile.description}</p>
                    <div className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-3">
                      {agencyProfile.specialties.map(s => (
                        <span key={s} className="px-3 md:px-4 py-1 md:py-1.5 bg-rose-50 text-rose-600 text-[10px] md:text-xs font-black rounded-full uppercase tracking-widest border border-rose-100">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 pt-12 border-t border-gray-50">
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/40 backdrop-blur-sm border border-white/40 shadow-sm rounded-2xl flex items-center justify-center text-gray-400 border border-gray-100">
                      <Globe className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Website</p>
                      {agencyProfile.website ? (
                        <a href={`https://${agencyProfile.website}`} target="_blank" rel="noopener noreferrer" className="font-bold text-blue-600 hover:underline">
                          {agencyProfile.website}
                        </a>
                      ) : (
                        <p className="font-bold text-gray-900">Not provided</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/40 backdrop-blur-sm border border-white/40 shadow-sm rounded-2xl flex items-center justify-center text-gray-400 border border-gray-100">
                      <Phone className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Phone</p>
                      <a href={`tel:${agencyProfile.phone}`} className="font-bold text-gray-900 hover:text-rose-600 transition-colors">
                        {agencyProfile.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/40 backdrop-blur-sm border border-white/40 shadow-sm rounded-2xl flex items-center justify-center text-gray-400 border border-gray-100">
                      <Mail className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Email</p>
                      <a href={`mailto:${agencyEmail}`} className="font-bold text-gray-900 hover:text-rose-600 transition-colors">
                        {agencyEmail}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-400 border border-orange-100">
                      <Star className="w-7 h-7 fill-current" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Rating</p>
                      <p className="font-bold text-gray-900">4.9 <span className="text-gray-400 font-medium">(120 reviews)</span></p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-[2.5rem] shadow-sm border border-gray-100 p-10">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight">Payout Methods</h3>
                    <p className="text-gray-500 font-medium mt-1">Manage how you receive payments from bookings</p>
                  </div>
                  <button 
                    onClick={() => {
                      setEditingPaymentMethod(null);
                      setPaymentForm({ type: 'Bank Account', details: '', bankName: '', accountName: '', accountNumber: '', ifsc: '', upiId: '', isDefault: false });
                      setShowAgencyPaymentModal(true);
                    }}
                    className="px-5 py-2.5 bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-all flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Add Method
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {agencyPaymentMethods.map((method) => (
                    <div key={method.id} className="p-6 rounded-2xl border border-gray-200 hover:border-rose-200 transition-colors group relative">
                      {method.isDefault && (
                        <span className="absolute top-4 right-4 px-3 py-1 bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-widest rounded-full">Default</span>
                      )}
                      <div className="w-12 h-12 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/40 backdrop-blur-sm border border-white/40 shadow-sm rounded-xl flex items-center justify-center text-gray-600 mb-4">
                        {method.type === 'Bank Account' ? <Building2 className="w-6 h-6" /> : <CreditCard className="w-6 h-6" />}
                      </div>
                      <p className="font-bold text-gray-900 text-lg mb-1">{method.type}</p>
                      <p className="text-gray-500 font-mono text-sm mb-6">{method.details}</p>
                      <div className="flex gap-3">
                        <button 
                          onClick={() => {
                            setEditingPaymentMethod(method);
                            setPaymentForm(method);
                            setShowAgencyPaymentModal(true);
                          }}
                          className="flex-1 py-2 bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 text-gray-700 rounded-lg font-bold text-sm hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 transition-colors"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => {
                            if(window.confirm("Remove this payment method?")) {
                              setAgencyPaymentMethods(agencyPaymentMethods.filter(m => m.id !== method.id));
                            }
                          }}
                          className="flex-1 py-2 bg-rose-50 text-rose-600 rounded-lg font-bold text-sm hover:bg-rose-100 transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      )}
        </main>

        {/* Send Quote Modal */}
        <AnimatePresence>
          {showSendQuoteModal !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-xl"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-black text-gray-900">Send Quote</h3>
                  <button onClick={() => setShowSendQuoteModal(null)} className="p-2 hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-full transition-colors">
                    <X className="w-6 h-6 text-gray-500" />
                  </button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Proposed Price (₹)</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 45,000"
                      value={quoteForm.price}
                      onChange={(e) => setQuoteForm({...quoteForm, price: e.target.value})}
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 transition-colors bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Quote Details & Itinerary</label>
                    <textarea 
                      placeholder="Describe what's included..."
                      rows={4}
                      value={quoteForm.details}
                      onChange={(e) => setQuoteForm({...quoteForm, details: e.target.value})}
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 transition-colors bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 resize-none"
                    />
                  </div>
                  <button 
                    onClick={() => {
                      const req = agencyRequests.find(r => r.id === showSendQuoteModal);
                      if (req) {
                        setAgencyQuotes([...agencyQuotes, { ...req, quotePrice: quoteForm.price, quoteDetails: quoteForm.details, sentAt: 'Just now' }]);
                        setAgencyRequests(agencyRequests.filter(r => r.id !== showSendQuoteModal));
                        
                        setSentRequests(sentRequests.map(sr => {
                          if (sr.id === req.id) {
                            return {
                              ...sr,
                              status: `${sr.quotes.length + 1} Quotes Received`,
                              quotes: [...sr.quotes, {
                                agency: agencyProfile.name || 'Your Agency',
                                price: quoteForm.price,
                                rating: 5.0,
                                inclusions: ['Custom inclusions based on request'],
                                exclusions: ['Flights', 'Visa'],
                                message: quoteForm.details
                              }]
                            };
                          }
                          return sr;
                        }));
                      }
                      setShowSendQuoteModal(null);
                      setQuoteForm({ price: '', details: '' });
                      setAgencyDashboardTab('quotes');
                    }}
                    className="w-full bg-rose-600/90 backdrop-blur-md border border-rose-500/50 shadow-lg text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 hover:bg-rose-600 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1 shadow-lg shadow-rose-200 mt-4"
                  >
                    Send Quote to Traveller
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Message Modal */}
        <AnimatePresence>
          {showMessageModal !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-xl"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-black text-gray-900">Send Message</h3>
                  <button onClick={() => setShowMessageModal(null)} className="p-2 hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-full transition-colors">
                    <X className="w-6 h-6 text-gray-500" />
                  </button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Your Message</label>
                    <textarea 
                      placeholder="Type your message here..."
                      rows={5}
                      value={messageForm}
                      onChange={(e) => setMessageForm(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 transition-colors bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 resize-none"
                    />
                  </div>
                  <button 
                    onClick={() => {
                      // In a real app, this would send a message via API
                      setShowMessageModal(null);
                      setMessageForm('');
                      alert("Message sent successfully!");
                    }}
                    className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-colors shadow-lg mt-4"
                  >
                    Send Message
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Itinerary Modal */}
        <AnimatePresence>
          {showItineraryModal !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-3xl p-6 md:p-8 w-full max-w-2xl shadow-xl max-h-[90vh] overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-black text-gray-900">Itinerary Details</h3>
                  <button onClick={() => setShowItineraryModal(null)} className="p-2 hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-full transition-colors">
                    <X className="w-6 h-6 text-gray-500" />
                  </button>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/40 backdrop-blur-sm border border-white/40 shadow-sm rounded-2xl p-6 border border-gray-100">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-gray-900 mb-1">{showItineraryModal.destination}</h4>
                        <p className="text-gray-500 font-medium">{showItineraryModal.date} • {showItineraryModal.people} Travelers</p>
                      </div>
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wider">
                        {showItineraryModal.status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Client</p>
                        <p className="font-medium text-gray-900">{showItineraryModal.name}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Price</p>
                        <p className="font-bold text-gray-900">₹{showItineraryModal.price}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Special Requirements</h4>
                    <p className="text-gray-700 bg-orange-50 p-4 rounded-xl border border-orange-100">
                      {showItineraryModal.requirements || "No special requirements specified."}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Daily Schedule</h4>
                    <div className="space-y-4">
                      {[1, 2, 3].map((day) => (
                        <div key={day} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-sm">
                              {day}
                            </div>
                            {day !== 3 && <div className="w-0.5 h-full bg-rose-100 my-1"></div>}
                          </div>
                          <div className="pb-4">
                            <h5 className="font-bold text-gray-900 mb-1">Day {day}</h5>
                            <p className="text-gray-600 text-sm">Detailed itinerary for day {day} will be displayed here based on the specific package details.</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Traveller Profile Modal */}
        <AnimatePresence>
          {showTravellerProfile !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-3xl p-6 md:p-8 w-full max-w-md shadow-xl"
              >
                {(() => {
                  const req = agencyRequests.find(r => r.id === showTravellerProfile) || 
                              agencyQuotes.find(r => r.id === showTravellerProfile) ||
                              agencyBookingsList.find(r => r.id === showTravellerProfile);
                  if (!req) return null;
                  return (
                    <>
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-4">
                          <img src={getImageUrl(req.name)} alt={req.name} className="w-16 h-16 rounded-[1.5rem] object-cover shadow-sm border border-rose-100" />
                          <div>
                            <h3 className="text-2xl font-black text-gray-900 tracking-tight">{req.name}</h3>
                            <p className="text-gray-500 font-medium">Traveller</p>
                          </div>
                        </div>
                        <button onClick={() => setShowTravellerProfile(null)} className="p-2 hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-full transition-colors">
                          <X className="w-6 h-6 text-gray-500" />
                        </button>
                      </div>
                      
                      <div className="space-y-4 mb-8">
                        <div className="p-4 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/40 backdrop-blur-sm border border-white/40 shadow-sm rounded-2xl border border-gray-100">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Member Since</p>
                          <p className="font-bold text-gray-900">January 2026</p>
                        </div>
                        <div className="p-4 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/40 backdrop-blur-sm border border-white/40 shadow-sm rounded-2xl border border-gray-100">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Previous Trips</p>
                          <p className="font-bold text-gray-900">4 Completed</p>
                        </div>
                        <div className="p-4 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/40 backdrop-blur-sm border border-white/40 shadow-sm rounded-2xl border border-gray-100">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Preferred Style</p>
                          <p className="font-bold text-gray-900">Luxury, Adventure</p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button 
                          onClick={() => {
                            setShowTravellerProfile(null);
                            setShowMessageModal(req.id);
                          }}
                          className="flex-1 py-3.5 bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                        >
                          <MessageSquare className="w-4 h-4" /> Message
                        </button>
                        <button 
                          onClick={() => {
                            setShowTravellerProfile(null);
                            setShowSendQuoteModal(req.id);
                          }}
                          className="flex-1 py-3.5 bg-rose-600/90 backdrop-blur-md border border-rose-500/50 shadow-lg text-white rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 hover:bg-rose-600 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1 shadow-lg shadow-rose-200"
                        >
                          Send Quote
                        </button>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Edit Profile Modal */}
        <AnimatePresence>
          {isEditingAgencyProfile && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-12 overflow-y-auto"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-3xl p-6 md:p-8 w-full max-w-2xl shadow-xl my-auto"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-black text-gray-900">Edit Agency Profile</h3>
                  <button onClick={() => setIsEditingAgencyProfile(false)} className="p-2 hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-full transition-colors">
                    <X className="w-6 h-6 text-gray-500" />
                  </button>
                </div>
                <div className="space-y-4">
                  <div className="flex flex-col items-center mb-6">
                    <div className="w-24 h-24 bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl flex items-center justify-center text-gray-400 mb-3 overflow-hidden border-2 border-dashed border-gray-300 relative group cursor-pointer">
                      {agencyEditForm.logo ? (
                        <img src={agencyEditForm.logo} alt="Agency Office" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        <Building2 className="w-8 h-8" />
                      )}
                      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Upload className="w-6 h-6 text-white mb-1" />
                        <span className="text-[10px] text-white font-bold">Upload</span>
                      </div>
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              if (event.target?.result) {
                                setAgencyEditForm({...agencyEditForm, logo: event.target.result as string});
                              }
                            };
                            reader.readAsDataURL(e.target.files[0]);
                          }
                        }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 font-medium text-center max-w-[250px]">
                      Upload your <span className="font-bold text-gray-900">Office Photo</span> or <span className="font-bold text-gray-900">Agency Logo</span>. <br/>
                      <span className="text-rose-500 font-bold">Do not upload personal photos.</span>
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Agency Name</label>
                    <input 
                      type="text" 
                      value={agencyEditForm.name}
                      onChange={(e) => setAgencyEditForm({...agencyEditForm, name: e.target.value})}
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 transition-colors bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Location</label>
                    <input 
                      type="text" 
                      value={agencyEditForm.location}
                      onChange={(e) => setAgencyEditForm({...agencyEditForm, location: e.target.value})}
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 transition-colors bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Description</label>
                    <textarea 
                      rows={3}
                      value={agencyEditForm.description}
                      onChange={(e) => setAgencyEditForm({...agencyEditForm, description: e.target.value})}
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 transition-colors bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 resize-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Phone</label>
                      <input 
                        type="text" 
                        value={agencyEditForm.phone}
                        onChange={(e) => setAgencyEditForm({...agencyEditForm, phone: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 transition-colors bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Website</label>
                      <input 
                        type="text" 
                        value={agencyEditForm.website}
                        onChange={(e) => setAgencyEditForm({...agencyEditForm, website: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 transition-colors bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Specialties (comma separated)</label>
                    <input 
                      type="text" 
                      value={agencyEditForm.specialties.join(', ')}
                      onChange={(e) => setAgencyEditForm({...agencyEditForm, specialties: e.target.value.split(',').map(s => s.trim()).filter(s => s)})}
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 transition-colors bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300"
                      placeholder="e.g. Luxury, Adventure, Honeymoon"
                    />
                  </div>
                  <button 
                    onClick={() => {
                      setAgencyProfile(agencyEditForm);
                      setIsEditingAgencyProfile(false);
                    }}
                    className="w-full bg-rose-600/90 backdrop-blur-md border border-rose-500/50 shadow-lg text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 hover:bg-rose-600 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1 shadow-lg shadow-rose-200 mt-6"
                  >
                    Save Changes
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden fixed bottom-0 w-full bg-white/80 backdrop-blur-xl border-t border-white/50 flex items-center justify-start sm:justify-around overflow-x-auto gap-1 px-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 z-40 shadow-[0_-4px_12px_-1px_rgba(0,0,0,0.05)] hide-scrollbar">
          <button onClick={() => navigateAgencyTab('overview')} className={`flex-shrink-0 flex flex-col items-center p-2 min-w-[64px] ${agencyDashboardTab === 'overview' ? 'text-rose-600' : 'text-gray-400 hover:text-gray-600'}`}>
            <Home className="w-5 h-5 mb-1" />
            <span className="text-[9px] font-bold">Home</span>
          </button>
          <button onClick={() => navigateAgencyTab('requests')} className={`flex-shrink-0 flex flex-col items-center p-2 min-w-[64px] relative ${agencyDashboardTab === 'requests' ? 'text-rose-600' : 'text-gray-400 hover:text-gray-600'}`}>
            <MessageSquare className="w-5 h-5 mb-1" />
            <span className="text-[9px] font-bold">Requests</span>
            <span className="absolute top-2 right-4 w-1.5 h-1.5 bg-rose-600 rounded-full"></span>
          </button>
          <button onClick={() => navigateAgencyTab('quotes')} className={`flex-shrink-0 flex flex-col items-center p-2 min-w-[64px] ${agencyDashboardTab === 'quotes' ? 'text-rose-600' : 'text-gray-400 hover:text-gray-600'}`}>
            <FileText className="w-5 h-5 mb-1" />
            <span className="text-[9px] font-bold">Quotes</span>
          </button>
          <button onClick={() => navigateAgencyTab('bookings')} className={`flex-shrink-0 flex flex-col items-center p-2 min-w-[64px] ${agencyDashboardTab === 'bookings' ? 'text-rose-600' : 'text-gray-400 hover:text-gray-600'}`}>
            <CheckCircle2 className="w-5 h-5 mb-1" />
            <span className="text-[9px] font-bold">Bookings</span>
          </button>
          <button onClick={() => navigateAgencyTab('revenue')} className={`flex-shrink-0 flex flex-col items-center p-2 min-w-[64px] ${agencyDashboardTab === 'revenue' ? 'text-rose-600' : 'text-gray-400 hover:text-gray-600'}`}>
            <TrendingUp className="w-5 h-5 mb-1" />
            <span className="text-[9px] font-bold">Revenue</span>
          </button>
          <button onClick={() => navigateAgencyTab('profile')} className={`flex-shrink-0 flex flex-col items-center p-2 min-w-[64px] ${agencyDashboardTab === 'profile' ? 'text-rose-600' : 'text-gray-400 hover:text-gray-600'}`}>
            <Building2 className="w-5 h-5 mb-1" />
            <span className="text-[9px] font-bold">Profile</span>
          </button>
        </nav>
      </div>
    );
  };
  const handleLocationSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (locationInput.trim()) {
      setUserLocation(locationInput.trim());
    }
    setIsEditingLocation(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
      setShowLogin(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In a real app, we would reverse-geocode these coordinates.
          // For this MVP preview, we'll simulate a detected city.
          setTimeout(() => {
            setUserLocation("New Delhi, India");
            setIsLocating(false);
          }, 500);
        },
        (error) => {
          console.warn("Geolocation API returned an error, using default location:", error.message || error);
          setUserLocation("New Delhi, India");
          setIsLocating(false);
        },
        { enableHighAccuracy: false, timeout: 3000, maximumAge: 300000 }
      );
    } else {
      setUserLocation("New Delhi, India");
      setIsLocating(false);
    }
  }, []);

  useEffect(() => {
    if (revenueTimeframe === 'week') {
      setPerformanceData([
        { name: 'Mon', revenue: 45000, bookings: 3 },
        { name: 'Tue', revenue: 52000, bookings: 4 },
        { name: 'Wed', revenue: 38000, bookings: 2 },
        { name: 'Thu', revenue: 65000, bookings: 5 },
        { name: 'Fri', revenue: 85000, bookings: 7 },
        { name: 'Sat', revenue: 92000, bookings: 8 },
        { name: 'Sun', revenue: 43000, bookings: 3 },
      ]);
    } else if (revenueTimeframe === 'month') {
      setPerformanceData([
        { name: 'Week 1', revenue: 120000, bookings: 12 },
        { name: 'Week 2', revenue: 145000, bookings: 15 },
        { name: 'Week 3', revenue: 110000, bookings: 10 },
        { name: 'Week 4', revenue: 165000, bookings: 18 },
      ]);
    } else if (revenueTimeframe === 'year') {
      setPerformanceData([
        { name: 'Jan', revenue: 320000, bookings: 35 },
        { name: 'Feb', revenue: 280000, bookings: 30 },
        { name: 'Mar', revenue: 410000, bookings: 45 },
        { name: 'Apr', revenue: 450000, bookings: 50 },
        { name: 'May', revenue: 520000, bookings: 60 },
        { name: 'Jun', revenue: 480000, bookings: 55 },
        { name: 'Jul', revenue: 390000, bookings: 42 },
        { name: 'Aug', revenue: 420000, bookings: 48 },
        { name: 'Sep', revenue: 350000, bookings: 38 },
        { name: 'Oct', revenue: 480000, bookings: 52 },
        { name: 'Nov', revenue: 550000, bookings: 65 },
        { name: 'Dec', revenue: 620000, bookings: 75 },
      ]);
    }
  }, [revenueTimeframe]);

  const handleExportReport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "revenue_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    setSelectedDestination(null);
  }, [activeTab]);

  const getNearbySuggestions = (location: string | null) => {
    if (!location) return ['Haridwar', 'Manali', 'Shimla', 'Rishikesh', 'Agra', 'Jaipur'];
    const loc = location.toLowerCase();
    if (loc.includes('delhi') || loc.includes('noida') || loc.includes('gurgaon')) {
      return ['Haridwar', 'Manali', 'Shimla', 'Rishikesh', 'Agra', 'Jaipur'];
    } else if (loc.includes('mumbai') || loc.includes('pune')) {
      return ['Goa', 'Lonavala', 'Mahabaleshwar', 'Alibaug', 'Shirdi', 'Panchgani'];
    } else if (loc.includes('bangalore') || loc.includes('bengaluru')) {
      return ['Coorg', 'Ooty', 'Mysore', 'Wayanad', 'Gokarna', 'Nandi Hills'];
    } else if (loc.includes('chennai')) {
      return ['Pondicherry', 'Mahabalipuram', 'Yelagiri', 'Kodaikanal', 'Ooty'];
    } else if (loc.includes('kolkata')) {
      return ['Darjeeling', 'Sundarbans', 'Digha', 'Mandarmani', 'Shantiniketan'];
    }
    return ['Haridwar', 'Manali', 'Shimla', 'Rishikesh', 'Agra', 'Jaipur']; // Default
  };

  const getNearYouTripsList = (location: string | null) => {
    if (!location) {
      return [
        { id: 1, title: 'Agra Weekend Getaway', rating: 4.6, price: '₹5,000', img: 'tajmahal', type: 'Heritage', dest: 'Agra', startDate: '2026-08-10', endDate: '2026-08-12' },
        { id: 2, title: 'Jaipur Heritage', rating: 4.7, price: '₹8,000', img: 'palace', type: 'Heritage', dest: 'Jaipur', startDate: '2026-08-15', endDate: '2026-08-18' }
      ];
    }
    const loc = location.toLowerCase();
    if (loc.includes('delhi') || loc.includes('noida') || loc.includes('gurgaon')) {
      return [
        { id: 1, title: 'Agra Weekend Getaway', rating: 4.6, price: '₹5,000', img: 'tajmahal', type: 'Heritage', dest: 'Agra', startDate: '2026-08-10', endDate: '2026-08-12' },
        { id: 2, title: 'Jaipur Heritage', rating: 4.7, price: '₹8,000', img: 'palace', type: 'Heritage', dest: 'Jaipur', startDate: '2026-08-15', endDate: '2026-08-18' },
        { id: 3, title: 'Haridwar Divine Tour', rating: 4.8, price: '₹6,500', img: 'ganga', type: 'Spiritual', dest: 'Haridwar', startDate: '2026-08-20', endDate: '2026-08-23' },
        { id: 4, title: 'Rishikesh Rafting Adventure', rating: 4.9, price: '₹7,500', img: 'river', type: 'Adventure', dest: 'Rishikesh', startDate: '2026-09-01', endDate: '2026-09-04' }
      ];
    } else if (loc.includes('mumbai') || loc.includes('pune')) {
      return [
        { id: 5, title: 'Lonavala Monsoon Escape', rating: 4.5, price: '₹4,000', img: 'lonavala', type: 'Nature', dest: 'Lonavala', startDate: '2026-09-10', endDate: '2026-09-12' },
        { id: 6, title: 'Mahabaleshwar Strawberry Tour', rating: 4.6, price: '₹6,000', img: 'mahabaleshwar', type: 'Nature', dest: 'Mahabaleshwar', startDate: '2026-09-15', endDate: '2026-09-18' },
        { id: 7, title: 'Alibaug Beach Getaway', rating: 4.4, price: '₹5,000', img: 'beach', type: 'Beach', dest: 'Alibaug', startDate: '2026-09-20', endDate: '2026-09-22' },
        { id: 14, title: 'Goa Coastal Getaway', rating: 4.8, price: '₹12,500', img: 'goa', type: 'Beach', dest: 'Goa', startDate: '2026-10-20', endDate: '2026-10-25' }
      ];
    } else if (loc.includes('bangalore') || loc.includes('bengaluru')) {
      return [
        { id: 8, title: 'Nandi Hills Sunrise Trek', rating: 4.4, price: '₹2,500', img: 'hills', type: 'Adventure', dest: 'Nandi Hills', startDate: '2026-10-01', endDate: '2026-10-02' },
        { id: 9, title: 'Mysore Palace Heritage Tour', rating: 4.7, price: '₹4,500', img: 'palace', type: 'Heritage', dest: 'Mysore', startDate: '2026-10-05', endDate: '2026-10-08' },
        { id: 10, title: 'Coorg Coffee Plantation Stay', rating: 4.8, price: '₹9,000', img: 'nature', type: 'Nature', dest: 'Coorg', startDate: '2026-10-12', endDate: '2026-10-16' },
        { id: 15, title: 'Gokarna Beach Trek', rating: 4.9, price: '₹8,500', img: 'beach', type: 'Beach', dest: 'Gokarna', startDate: '2026-11-01', endDate: '2026-11-05' }
      ];
    }
    // Default fallback
    return [
      { id: 1, title: 'Agra Weekend Getaway', rating: 4.6, price: '₹5,000', img: 'tajmahal', type: 'Heritage', dest: 'Agra', startDate: '2026-08-10', endDate: '2026-08-12' },
      { id: 2, title: 'Jaipur Heritage', rating: 4.7, price: '₹8,000', img: 'palace', type: 'Heritage', dest: 'Jaipur', startDate: '2026-08-15', endDate: '2026-08-18' },
      { id: 3, title: 'Haridwar Divine Tour', rating: 4.8, price: '₹6,500', img: 'ganga', type: 'Spiritual', dest: 'Haridwar', startDate: '2026-08-20', endDate: '2026-08-23' }
    ];
  };

  const featuredTrips = [
    { id: 1, title: 'Goa 5D/4N', rating: 4.8, price: '₹18,000', img: 'goa', type: 'Beach', dest: 'Goa', startDate: '2026-10-20', endDate: '2026-10-25' },
    { id: 2, title: 'Varanasi Darshan', rating: 4.9, price: '₹12,000', img: 'temple', type: 'Spiritual', dest: 'Varanasi', startDate: '2026-10-12', endDate: '2026-10-16' },
    { id: 3, title: 'Kedarnath Yatra', rating: 4.9, price: '₹25,000', img: 'mountain', type: 'Spiritual', dest: 'Kedarnath', startDate: '2026-11-05', endDate: '2026-11-10' },
    { id: 4, title: 'Manali Adventure', rating: 4.7, price: '₹15,000', img: 'snow', type: 'Mountains', dest: 'Manali', startDate: '2026-11-15', endDate: '2026-11-20' },
    { id: 5, title: 'Agra Taj Mahal Weekend', rating: 4.6, price: '₹5,000', img: 'tajmahal', type: 'Heritage', dest: 'Agra', startDate: '2026-08-10', endDate: '2026-08-12' },
    { id: 6, title: 'Jaipur Heritage & Forts', rating: 4.7, price: '₹8,000', img: 'palace', type: 'Heritage', dest: 'Jaipur', startDate: '2026-08-15', endDate: '2026-08-18' },
    { id: 7, title: 'Haridwar Divine Ganga Tour', rating: 4.8, price: '₹6,500', img: 'ganga', type: 'Spiritual', dest: 'Haridwar', startDate: '2026-08-20', endDate: '2026-08-23' },
    { id: 8, title: 'Rishikesh Rafting & Yoga', rating: 4.9, price: '₹9,500', img: 'river', type: 'Adventure', dest: 'Rishikesh', startDate: '2026-09-01', endDate: '2026-09-04' },
    { id: 9, title: 'Goa Monsoon Getaway', rating: 4.5, price: '₹14,000', img: 'beach', type: 'Beach', dest: 'Goa', startDate: '2026-10-20', endDate: '2026-10-25' },
    { id: 10, title: 'Lonavala Hills Escape', rating: 4.5, price: '₹4,000', img: 'lonavala', type: 'Nature', dest: 'Lonavala', startDate: '2026-09-10', endDate: '2026-09-12' },
    { id: 11, title: 'Mahabaleshwar Scenic Retreat', rating: 4.6, price: '₹6,000', img: 'mahabaleshwar', type: 'Nature', dest: 'Mahabaleshwar', startDate: '2026-09-15', endDate: '2026-09-18' },
    { id: 12, title: 'Coorg Coffee Plantation Stay', rating: 4.8, price: '₹9,000', img: 'nature', type: 'Nature', dest: 'Coorg', startDate: '2026-10-12', endDate: '2026-10-16' },
    { id: 13, title: 'Ooty Lake and Gardens Tour', rating: 4.7, price: '₹7,500', img: 'garden', type: 'Nature', dest: 'Ooty', startDate: '2026-10-05', endDate: '2026-10-08' }
  ];

  const nearYouTrips = getNearYouTripsList(userLocation);

  const [groupTrips, setGroupTrips] = useState([
    { id: 1, title: 'Varanasi Devotee', dest: 'Varanasi', size: '12/20', dates: '12-16 Oct', budget: '₹10,000', img: 'ganga', type: 'Spiritual', price: '₹10,000', startDate: '2026-10-12', endDate: '2026-10-16' },
    { id: 2, title: 'Goa Getaway', dest: 'Goa', size: '3/6', dates: '20-25 Oct', budget: '₹15,000', img: 'beach', type: 'Beach', price: '₹15,000', startDate: '2026-10-20', endDate: '2026-10-25' },
    { id: 3, title: 'Kedarnath Trek', dest: 'Kedarnath', size: '8/15', dates: '05-10 Nov', budget: '₹22,000', img: 'himalaya', type: 'Spiritual', price: '₹22,000', startDate: '2026-11-05', endDate: '2026-11-10' },
    { id: 4, title: 'Rishikesh Rafting', dest: 'Rishikesh', size: '10/15', dates: '15-18 Nov', budget: '₹12,000', img: 'river', type: 'Mountains', price: '₹12,000', startDate: '2026-11-15', endDate: '2026-11-18' }
  ]);

  const generateCoTravellers = (tripId: number) => {
    const allNames = ['Aarav', 'Priya', 'Rohan', 'Sneha', 'Vikram', 'Anita', 'Rahul', 'Neha', 'Siddharth', 'Pooja', 'Karan', 'Simran', 'Arjun', 'Meera'];
    const count = 3 + (tripId % 3);
    const travellers = [];
    for(let i=0; i<count; i++) {
        const nameIndex = (tripId * 7 + i * 5) % allNames.length;
        const name = allNames[nameIndex];
        const age = 22 + ((tripId + i) % 15);
        travellers.push({
            id: 100 + i,
            name,
            age,
            gender: i % 2 === 0 ? 'Male' : 'Female',
            photo: `https://i.pravatar.cc/150?u=${name}`
        });
    }
    return travellers;
  };

  const mockGroupTripDetails = {
    id: 1,
    title: 'Weekend in Gokarna',
    agency: { name: 'Wanderlust Travels', rating: 4.8 },
    overview: 'Join us for an unforgettable weekend in Gokarna. Experience pristine beaches, serene sunsets, and a vibrant community of like-minded travelers. Perfect for a quick getaway from the city hustle.',
    itinerary: [
      { day: 1, title: 'Arrival & Beach Trek', desc: 'Reach Gokarna, check-in to beachside tents, and start the famous 5-beach trek.' },
      { day: 2, title: 'Water Sports & Sunset', desc: 'Enjoy water sports at Om Beach, followed by a mesmerizing sunset at Kudle Beach.' },
      { day: 3, title: 'Temple Visit & Departure', desc: 'Visit the Mahabaleshwar Temple and depart for the return journey.' }
    ],
    costBreakdown: [
      { item: 'Accommodation (2 Nights)', cost: '₹3,000' },
      { item: 'Travel (To & Fro)', cost: '₹2,500' },
      { item: 'Meals (Breakfast & Dinner)', cost: '₹2,000' },
      { item: 'Activities & Guide', cost: '₹1,000' }
    ],
    coTravellers: generateCoTravellers(1)
  };

  const mockTripDetails = {
    id: 1,
    title: 'Goa 5D/4N',
    price: '₹18,000',
    img: 'goa',
    type: 'Beach',
    agency: { name: 'Coastal Escapes', rating: 4.8, verified: true },
    overview: 'Experience the best of Goa with our curated 5 days and 4 nights package. Includes beach hopping, water sports, and heritage tours.',
    itinerary: [
      { day: 1, title: 'Arrival & North Goa Beaches', desc: 'Check-in and visit Baga and Calangute beaches.' },
      { day: 2, title: 'Fort Aguada & Water Sports', desc: 'Explore the historic fort and enjoy parasailing.' },
      { day: 3, title: 'South Goa Tour', desc: 'Visit Colva beach and Mangueshi Temple.' },
      { day: 4, title: 'Dudhsagar Waterfalls', desc: 'Full day excursion to the majestic waterfalls.' },
      { day: 5, title: 'Departure', desc: 'Transfer to airport/railway station.' }
    ],
    costBreakdown: [
      { item: 'Accommodation (4 Nights)', cost: '₹8,000' },
      { item: 'Local Transfers', cost: '₹3,000' },
      { item: 'Meals (Breakfast & Dinner)', cost: '₹4,000' },
      { item: 'Activities & Sightseeing', cost: '₹3,000' }
    ]
  };

  const [searchQuery, setSearchQuery] = useState("");
  const [searchBudget, setSearchBudget] = useState("");
  const [searchStartDate, setSearchStartDate] = useState("");
  const [searchEndDate, setSearchEndDate] = useState("");

  const [activeSearchQuery, setActiveSearchQuery] = useState("");
  const [activeSearchBudget, setActiveSearchBudget] = useState("");
  const [activeSearchStartDate, setActiveSearchStartDate] = useState("");
  const [activeSearchEndDate, setActiveSearchEndDate] = useState("");


  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab, agencyDashboardTab, activeProfileSection, selectedTrip?.id, selectedGroupTrip?.id, selectedDestination?.name]);

  const handleSearchExecute = () => {
    setActiveSearchQuery(searchQuery);
    setActiveSearchBudget(searchBudget);
    setActiveSearchStartDate(searchStartDate);
    setActiveSearchEndDate(searchEndDate);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setSearchBudget("");
    setSearchStartDate("");
    setSearchEndDate("");
    setActiveSearchQuery("");
    setActiveSearchBudget("");
    setActiveSearchStartDate("");
    setActiveSearchEndDate("");
  };

  const filterTrip = (trip: any, priceField: string) => {
    let matchesCategory = true;
    if (activeCategory === 'Spiritual/Tirth') matchesCategory = trip.type === 'Spiritual';
    else if (activeCategory === 'Beach') matchesCategory = trip.type === 'Beach';
    else if (activeCategory === 'Mountains') matchesCategory = trip.type === 'Mountains';
    else if (activeCategory === 'Budget') matchesCategory = parseInt(trip[priceField].replace(/[^0-9]/g, '')) <= 15000;

    let matchesSearch = true;
    if (activeSearchQuery.trim() !== "") {
      const query = activeSearchQuery.toLowerCase();
      matchesSearch = (trip.title && trip.title.toLowerCase().includes(query)) || 
                      (trip.dest && trip.dest.toLowerCase().includes(query)) ||
                      (trip.type && trip.type.toLowerCase().includes(query));
    }

    let matchesBudget = true;
    if (activeSearchBudget.trim() !== "") {
      const maxBudget = parseInt(activeSearchBudget.replace(/[^0-9]/g, ''));
      if (!isNaN(maxBudget)) {
        matchesBudget = parseInt(trip[priceField].replace(/[^0-9]/g, '')) <= maxBudget;
      }
    }

    let matchesStartDate = true;
    if (activeSearchStartDate && trip.startDate) {
      matchesStartDate = trip.startDate >= activeSearchStartDate;
    }

    let matchesEndDate = true;
    if (activeSearchEndDate && trip.endDate) {
      matchesEndDate = trip.endDate <= activeSearchEndDate;
    }

    return matchesCategory && matchesSearch && matchesBudget && matchesStartDate && matchesEndDate;
  };

  const combinedFeaturedTrips = [...publishedAgencyTrips, ...featuredTrips];
  const filteredFeaturedTrips = combinedFeaturedTrips.filter(t => filterTrip(t, 'price'));
  const filteredNearYouTrips = nearYouTrips.filter(t => filterTrip(t, 'price'));
  const filteredGroupTrips = groupTrips.filter(t => filterTrip(t, 'budget'));

  const handleTripClick = (item: any) => {
    const numericPrice = parseInt((item.price || '').replace(/[^0-9]/g, '')) || 22500;
    
    const accommodation = Math.round(numericPrice * 0.45);
    const transfers = Math.round(numericPrice * 0.15);
    const meals = Math.round(numericPrice * 0.25);
    const activities = numericPrice - accommodation - transfers - meals;

    const formatPrice = (num: number) => `₹${num.toLocaleString('en-IN')}`;

    const dynamicTripDetails = {
      ...mockTripDetails,
      ...item,
      costBreakdown: (item.costBreakdown && item.costBreakdown.length > 0) ? item.costBreakdown : [
        { item: 'Accommodation', cost: formatPrice(accommodation) },
        { item: 'Local Transfers', cost: formatPrice(transfers) },
        { item: 'Meals', cost: formatPrice(meals) },
        { item: 'Activities & Sightseeing', cost: formatPrice(activities) }
      ],
      itinerary: (item.itinerary && item.itinerary.length > 0) ? item.itinerary : mockTripDetails.itinerary,
      inclusions: item.inclusions || (mockTripDetails as any).inclusions || ['Hotel Stay & Accommodation', 'Breakfast & Dinner', 'Private Sightseeing Transfers', 'Tour Guide Charges', 'All Applicable Taxes'],
      exclusions: item.exclusions || (mockTripDetails as any).exclusions || ['Airfare or Train Tickets', 'Personal Shopping & Laundry', 'Tips & Gratuities', 'Monument Entry Tickets']
    };
    setSelectedTrip(dynamicTripDetails);
    setSelectedTripTab('itinerary');
    setActiveTab('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-slate-50 to-teal-50 pb-24 md:pb-0 font-sans text-gray-900 relative overflow-x-clip">
        <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-rose-200/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-teal-200/40 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
        <div className="fixed top-1/2 left-1/2 w-[800px] h-[800px] bg-indigo-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-rose-500 to-orange-500 text-white"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <div className="relative w-28 h-28 mb-6">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
                  <motion.path 
                    d="M50 90C50 90 20 60 20 35C20 18.4315 33.4315 5 50 5C66.5685 5 80 18.4315 80 35C80 60 50 90 50 90Z" 
                    stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                  />
                  <motion.path 
                    d="M35 35L65 25L55 55L48 42L35 35Z" 
                    fill="white" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
                    initial={{ opacity: 0, x: -20, y: 20 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                  />
                  <motion.path 
                    d="M48 42L45 52L51 47" 
                    fill="white"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.3 }}
                  />
                </svg>
              </div>
              <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="text-5xl font-extrabold tracking-tight mb-3 drop-shadow-md"
              >
                Tripmate
              </motion.h1>
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="text-lg font-medium opacity-90 tracking-wide"
              >
                Your Journey, Shared.
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showLogin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex flex-col items-center bg-white/80 backdrop-blur-xl px-6 overflow-y-auto py-12"
          >
            <div className="w-full max-w-md flex flex-col items-center my-auto">
              <div className="w-20 h-20 text-rose-600 mb-8">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
                  <path d="M50 90C50 90 20 60 20 35C20 18.4315 33.4315 5 50 5C66.5685 5 80 18.4315 80 35C80 60 50 90 50 90Z" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M35 35L65 25L55 55L48 42L35 35Z" fill="currentColor" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M48 42L45 52L51 47" fill="currentColor" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Welcome to Tripmate</h2>
              <p className="text-gray-500 mb-8 text-center">Sign in to discover and share amazing journeys.</p>
              
              {/* Login Type Toggle */}
              <div className="w-full bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 p-1 rounded-xl flex mb-8">
                <button 
                  onClick={() => setLoginType('traveller')}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
                    loginType === 'traveller' 
                      ? 'bg-white/80 backdrop-blur-md text-rose-600 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-white/60' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Traveller
                </button>
                <button 
                  onClick={() => setLoginType('agency')}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
                    loginType === 'agency' 
                      ? 'bg-white/80 backdrop-blur-md text-rose-600 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-white/60' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Agency
                </button>
              </div>

              {loginType === 'traveller' ? (
                <>
                  <button 
                    onClick={() => {
                      setIsLoggedIn(true);
                      setUserRole('traveller');
                      setShowLogin(false);
                    }}
                    className="w-full flex items-center justify-center gap-3 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-gray-300 text-gray-700 py-3.5 px-4 rounded-xl font-bold hover:bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 transition-colors mb-4 shadow-sm"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Continue with Google
                  </button>
                  
                  <button 
                    onClick={() => {
                      setIsLoggedIn(true);
                      setUserRole('traveller');
                      setShowLogin(false);
                    }}
                    className="w-full flex items-center justify-center gap-3 bg-[#1877F2] text-white py-3.5 px-4 rounded-xl font-bold hover:bg-[#166FE5] transition-colors shadow-sm mb-6"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Continue with Facebook
                  </button>
                </>
              ) : (
                <div className="w-full space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Agency Email</label>
                    <input 
                      type="email" 
                      placeholder="agency@example.com"
                      value={agencyEmail}
                      onChange={(e) => setAgencyEmail(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 transition-colors bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Password</label>
                    <input 
                      type="password" 
                      placeholder="••••••••"
                      value={agencyPassword}
                      onChange={(e) => setAgencyPassword(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 transition-colors bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300"
                    />
                  </div>
                  <button 
                    onClick={() => {
                      setIsLoggedIn(true);
                      setUserRole('agency');
                      setShowLogin(false);
                      setShowAgencySetup(true);
                    }}
                    className="w-full bg-rose-600/90 backdrop-blur-md border border-rose-500/50 shadow-lg text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 hover:bg-rose-600 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1 shadow-lg shadow-rose-200 mt-2"
                  >
                    Agency Login
                  </button>

                  <div className="flex items-center gap-4 my-2">
                    <div className="flex-1 h-px bg-gray-200"></div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">OR</span>
                    <div className="flex-1 h-px bg-gray-200"></div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => {
                        setIsLoggedIn(true);
                        setUserRole('agency');
                        setShowLogin(false);
                        setShowAgencySetup(true);
                      }}
                      className="flex items-center justify-center gap-2 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-gray-300 text-gray-700 py-3 px-2 rounded-xl font-bold hover:bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 transition-colors shadow-sm text-sm"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                      </svg>
                      Google
                    </button>
                    <button 
                      onClick={() => {
                        setIsLoggedIn(true);
                        setUserRole('agency');
                        setShowLogin(false);
                        setShowAgencySetup(true);
                      }}
                      className="flex items-center justify-center gap-2 bg-[#1877F2] text-white py-3 px-2 rounded-xl font-bold hover:bg-[#166FE5] transition-colors shadow-sm text-sm"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                      Facebook
                    </button>
                  </div>

                  <p className="text-center text-sm text-gray-500">
                    Don't have an agency account? <button className="text-rose-600 font-bold">Register</button>
                  </p>
                </div>
              )}

              <button 
                onClick={() => {
                  setShowLogin(false);
                  setUserRole(loginType);
                  if (loginType === 'agency') {
                    setShowAgencySetup(true);
                  } else {
                    setIsLoggedIn(true);
                  }
                }}
                className="text-gray-500 font-medium hover:text-gray-900 transition-colors"
              >
                Skip for now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAgencySetup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex flex-col items-center bg-white/80 backdrop-blur-xl px-6 overflow-y-auto py-12"
          >
            <div className="w-full max-w-2xl">
              {/* Enhanced Header */}
              <div className="text-center mb-12">
                <div className="w-20 h-20 bg-rose-50 text-rose-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-rose-100">
                  <Building2 className="w-10 h-10" />
                </div>
                <h2 className="text-4xl font-black text-gray-900 mb-3 tracking-tight">Agency Onboarding</h2>
                <p className="text-lg text-gray-500 max-w-md mx-auto">Complete your professional profile to start receiving high-quality travel leads.</p>
              </div>

              <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-[2.5rem] border border-gray-100 p-8 md:p-10 shadow-xl shadow-gray-100/50 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Agency Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Wanderlust Travels"
                      value={agencyProfile.name}
                      onChange={(e) => setAgencyProfile({...agencyProfile, name: e.target.value})}
                      className="w-full px-5 py-4 rounded-2xl border border-gray-200 outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-500/5 transition-all bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2.5 ml-1">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input 
                        type="text" 
                        placeholder="City, Country"
                        value={agencyProfile.location}
                        onChange={(e) => setAgencyProfile({...agencyProfile, location: e.target.value})}
                        className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-500/5 transition-all bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/50"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3 ml-1">Agency Description</label>
                  <textarea 
                    placeholder="Briefly describe your agency's expertise and history..."
                    rows={4}
                    value={agencyProfile.description}
                    onChange={(e) => setAgencyProfile({...agencyProfile, description: e.target.value})}
                    className="w-full px-5 py-4 rounded-2xl border border-gray-200 outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-500/5 transition-all bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/50 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-8">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2.5 ml-1">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input 
                        type="tel" 
                        placeholder="+91 98765 43210"
                        value={agencyProfile.phone}
                        onChange={(e) => setAgencyProfile({...agencyProfile, phone: e.target.value})}
                        className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-500/5 transition-all bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/50"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Specialties</label>
                  <div className="flex flex-wrap gap-2">
                    {['Luxury', 'Adventure', 'Budget', 'Honeymoon', 'Family', 'Solo', 'Corporate', 'Cultural'].map((specialty) => (
                      <button
                        key={specialty}
                        onClick={() => {
                          const current = agencyProfile.specialties;
                          if (current.includes(specialty)) {
                            setAgencyProfile({...agencyProfile, specialties: current.filter(s => s !== specialty)});
                          } else {
                            setAgencyProfile({...agencyProfile, specialties: [...current, specialty]});
                          }
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                          agencyProfile.specialties.includes(specialty)
                            ? 'bg-rose-600 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {specialty}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={() => {
                      setShowAgencySetup(false);
                      setShowAgencyWelcome(true);
                    }}
                    disabled={!agencyProfile.name || !agencyProfile.location}
                    className="w-full bg-rose-600/90 backdrop-blur-md border border-rose-500/50 shadow-lg text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 hover:bg-rose-600 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1 shadow-lg shadow-rose-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    Complete Setup <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAgencyWelcome && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-rose-600 text-white px-6"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="w-24 h-24 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/20 rounded-3xl flex items-center justify-center mx-auto mb-8 backdrop-blur-sm">
                <CheckCircle2 className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-4xl font-bold mb-4">Welcome, {agencyProfile.name}!</h2>
              <p className="text-xl opacity-90 mb-12 max-w-md mx-auto">
                Your agency profile is ready. Start connecting with travellers and creating unforgettable memories.
              </p>
              <button 
                onClick={() => setShowAgencyWelcome(false)}
                className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 text-rose-600 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-rose-50 transition-colors shadow-xl"
              >
                Go to Dashboard
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {userRole === 'agency' ? renderAgencyDashboard() : (
        <>
          {/* Header */}
          <header className="bg-white/70 backdrop-blur-xl border-b border-white/50 fixed top-0 left-0 right-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-4 md:px-6 lg:px-8 py-3 md:h-20 flex justify-between items-center">
          <div className="flex items-center gap-2 md:gap-3 -ml-1 sm:-ml-2 md:-ml-4">
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 md:w-8 md:h-8 text-rose-600 flex-shrink-0">
                  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
                    <path d="M50 90C50 90 20 60 20 35C20 18.4315 33.4315 5 50 5C66.5685 5 80 18.4315 80 35C80 60 50 90 50 90Z" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M35 35L65 25L55 55L48 42L35 35Z" fill="currentColor" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M48 42L45 52L51 47" fill="currentColor" />
                  </svg>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-rose-600 tracking-tight leading-none">TripMate</h1>
              </div>
              <div className="flex items-center gap-1 mt-0.5 ml-6 sm:ml-8 text-[10px] md:text-xs text-gray-500 font-medium">
              {isLocating ? (
                <span className="animate-pulse flex items-center gap-1"><Navigation className="w-3 h-3 text-rose-500" /> Locating...</span>
              ) : (
                <div 
                  className="flex items-center gap-1 text-gray-700 cursor-default"
                  title="Your location (Auto-detected via GPS)"
                >
                  <MapPin className="w-3 h-3 text-rose-500 shrink-0" /> 
                  <span className="truncate max-w-[110px] sm:max-w-[200px] font-semibold text-gray-800">{userLocation}</span>
                  <span className="hidden sm:inline-block text-[9px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider scale-90">GPS Auto</span>
                </div>
              )}
            </div>
          </div>
        </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-6 text-sm font-medium text-gray-600">
            <button onClick={() => navigateToTab('home')} className={`transition-colors ${activeTab === 'home' ? 'text-rose-600' : 'hover:text-gray-900'}`}>Home</button>
            <button onClick={() => navigateToTab('explore')} className={`transition-colors ${activeTab === 'explore' ? 'text-rose-600' : 'hover:text-gray-900'}`}>Explore</button>
            <button onClick={() => navigateToTab('groups')} className={`transition-colors ${activeTab === 'groups' ? 'text-rose-600' : 'hover:text-gray-900'}`}>Groups</button>
            <button onClick={() => navigateToTab('requests')} className={`transition-colors ${activeTab === 'requests' ? 'text-rose-600' : 'hover:text-gray-900'}`}>Requests</button>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <button 
              onClick={() => {
                setSelectedTrip(null);
                setSelectedGroupTrip(null);
                setSelectedDestination(null);
                setUserRole('agency');
                setIsLoggedIn(true);
                // Ensure agency profile has some info so onboarding doesn't block the dashboard immediately
                if (!agencyProfile.name) {
                  setAgencyProfile({
                    name: 'TripMate Travel Agency',
                    description: 'Premium travel partner matching group and individual packages.',
                    website: 'www.tripmate-agency.com',
                    location: 'New Delhi, India',
                    phone: '+91 98765 43210',
                    logo: '',
                    specialties: ['Luxury', 'Adventure', 'Spiritual'],
                    verified: true
                  });
                }
              }}
              className="bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 px-3 sm:px-4 py-2 rounded-full font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer shrink-0"
            >
              <Briefcase className="w-4 h-4 shrink-0" />
              <span>Switch to Agent</span>
            </button>
            <button 
              onClick={() => navigateToTab('profile')}
              className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-colors ${activeTab === 'profile' ? 'bg-rose-50 text-rose-600' : 'hover:bg-white/50 hover:backdrop-blur-md hover:shadow-sm transition-all text-gray-700'}`}
            >
              <User className="w-5 h-5" />
              <span>Profile</span>
            </button>
            <button 
              onClick={() => navigateToTab('notifications')}
              className={`p-1.5 sm:p-2 rounded-full relative transition-colors ${activeTab === 'notifications' ? 'bg-rose-50 text-rose-600' : 'hover:bg-white/50 hover:backdrop-blur-md hover:shadow-sm transition-all text-gray-700'}`}
            >
              <Bell className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="absolute top-1 sm:top-1.5 right-1 sm:right-1.5 w-2 h-2 sm:w-2.5 sm:h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto pt-20 md:pt-24">
        {selectedTrip ? (
          <div className="px-4 md:px-8 lg:px-12 py-8 max-w-4xl mx-auto">
            <button onClick={() => setSelectedTrip(null)} className="text-gray-500 hover:text-gray-900 mb-6 flex items-center gap-2 font-medium cursor-pointer">
              &larr; Back
            </button>

            <div className="bg-white/90 backdrop-blur-xl border border-white/60 shadow-lg rounded-[2.5rem] overflow-hidden mb-8">
              {/* Hero Image */}
              <div className="h-64 md:h-80 bg-gray-200 relative">
                <img src={getImageUrl(selectedTrip.img)} alt={selectedTrip.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-black/70 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-xs font-extrabold shadow-sm">
                    📍 {selectedTrip.destination}
                  </span>
                  <span className="bg-rose-600 text-white px-3.5 py-1.5 rounded-full text-xs font-extrabold shadow-sm">
                    {selectedTrip.type || 'Group Trip'}
                  </span>
                </div>
              </div>

              <div className="p-6 md:p-8">
                {/* Header info */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6 gap-4 border-b border-gray-100 pb-6">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-2">{selectedTrip.title}</h2>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-gray-600">
                      <span className="flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                        <ShieldCheck className="w-4 h-4 text-emerald-600" /> Verified Package
                      </span>
                      <span className="flex items-center gap-1 text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                        <Calendar className="w-4 h-4 text-rose-500" /> {selectedTrip.dates || 'Upcoming Dates'}
                      </span>
                      <span className="flex items-center gap-1 text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                        <Users className="w-4 h-4 text-indigo-500" /> {selectedTrip.capacity || 12} Seats Capacity
                      </span>
                    </div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-left md:text-right shrink-0">
                    <div className="text-2xl md:text-3xl font-black text-rose-600">{selectedTrip.price}</div>
                    <div className="text-xs text-gray-500 font-bold">per person (All-Inclusive)</div>
                  </div>
                </div>

                {/* Agency Profile Info */}
                <div className="flex items-center justify-between p-4 bg-slate-50/80 rounded-2xl border border-slate-100 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-extrabold text-sm border border-rose-200">
                      {selectedTrip.agency?.name ? selectedTrip.agency.name[0] : 'T'}
                    </div>
                    <div>
                      <div className="text-[11px] text-gray-500 font-medium">Organized & Managed By</div>
                      <div className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                        {selectedTrip.agency?.name || 'TripMate Travel Agency'}
                        <span className="flex items-center text-amber-600 text-xs font-extrabold bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60">
                          <Star className="w-3.5 h-3.5 fill-current text-amber-500" /> {selectedTrip.agency?.rating || 4.9}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => { setSelectedTrip(null); setActiveTab('agencies'); }} className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer shadow-2xs">
                    View Agency
                  </button>
                </div>

                {/* Overview */}
                <div className="mb-8">
                  <h3 className="text-base font-bold text-gray-900 mb-2">Package Overview</h3>
                  <p className="text-gray-600 text-sm leading-relaxed font-medium">{selectedTrip.overview}</p>
                </div>

                {/* Segmented Control Tabs for Itinerary, Money Breakout, Inclusions */}
                <div className="mb-8 bg-slate-100/80 p-1.5 rounded-2xl flex flex-wrap sm:flex-nowrap gap-1 border border-slate-200/60">
                  <button
                    onClick={() => setSelectedTripTab('itinerary')}
                    className={`flex-1 py-3 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      selectedTripTab === 'itinerary'
                        ? 'bg-white text-rose-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Camera className="w-4 h-4 text-rose-600" /> Day-by-Day Itinerary ({selectedTrip.itinerary?.length || 0} Days)
                  </button>

                  <button
                    onClick={() => setSelectedTripTab('breakout')}
                    className={`flex-1 py-3 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      selectedTripTab === 'breakout'
                        ? 'bg-white text-emerald-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Coins className="w-4 h-4 text-emerald-600" /> Money Split & Breakout
                  </button>

                  <button
                    onClick={() => setSelectedTripTab('inclusions')}
                    className={`flex-1 py-3 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      selectedTripTab === 'inclusions'
                        ? 'bg-white text-indigo-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 text-indigo-600" /> Inclusions & Exclusions
                  </button>
                </div>

                {/* TAB 1: Day-by-Day Itinerary */}
                {selectedTripTab === 'itinerary' && (
                  <div className="mb-8 relative p-2 sm:p-6 rounded-3xl bg-slate-50/50 border border-slate-100 overflow-hidden">
                    <div className="flex justify-between items-center mb-6 px-2">
                      <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <Camera className="w-5 h-5 text-rose-600" /> Day-by-Day Itinerary ({selectedTrip.itinerary?.length || 0} Days)
                      </h3>
                      <span className="text-xs text-rose-700 bg-rose-50 font-bold px-3 py-1 rounded-full border border-rose-100">
                        {selectedTrip.itinerary?.length || 0} Scheduled Days
                      </span>
                    </div>

                    <div className="space-y-8 relative z-10 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-rose-400 before:via-rose-300 before:to-indigo-300">
                      {selectedTrip.itinerary && selectedTrip.itinerary.map((day: any, index: number) => (
                        <div key={day.day || index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                          
                          {/* Day Number Center Badge */}
                          <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-gradient-to-br from-rose-500 to-rose-600 text-white font-extrabold text-sm shadow-md shrink-0 z-10 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-transform duration-300 group-hover:scale-110">
                            {day.day}
                          </div>

                          {/* Card Content Box */}
                          <div className="w-[calc(100%-3.5rem)] md:w-[calc(50%-2.5rem)] bg-white/90 backdrop-blur-xl p-5 rounded-2xl border border-slate-200/80 shadow-sm group-hover:shadow-md transition-all duration-300">
                            
                            {/* Header Row with Title + Spot Badge + SMALL PHOTO THUMBNAIL beside name */}
                            <div className="flex items-start justify-between gap-3 border-b border-gray-100 pb-3 mb-3">
                              <div className="space-y-1.5 flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="bg-rose-50 text-rose-700 border border-rose-200/80 font-bold text-[11px] px-2.5 py-0.5 rounded-full">
                                    Day {day.day}
                                  </span>
                                  {day.placeName && (
                                    <span className="text-[11px] font-bold text-gray-700 bg-gray-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                                      <MapPin className="w-3 h-3 text-rose-500" /> Spot: {day.placeName}
                                    </span>
                                  )}
                                </div>
                                <h4 className="text-base font-extrabold text-gray-900 leading-snug">{day.title}</h4>
                              </div>

                              {/* Small photo thumbnail beside the name */}
                              {(day.photo || day.placeName) && (
                                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 border border-slate-200 shadow-sm relative group/img bg-slate-100">
                                  <img 
                                    src={getImageUrl(day.photo || day.placeName)} 
                                    alt={day.title} 
                                    className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-500" 
                                    referrerPolicy="no-referrer" 
                                  />
                                </div>
                              )}
                            </div>

                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-medium mb-3">{day.desc}</p>

                            {/* Meals & Stay */}
                            <div className="pt-2.5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                              {day.meals && day.meals.length > 0 && (
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="font-extrabold text-gray-400 text-[10px] uppercase tracking-wider">Meals:</span>
                                  {day.meals.map((m: string, mi: number) => (
                                    <span key={mi} className="px-2 py-0.5 bg-amber-50 text-amber-900 border border-amber-200/80 text-[11px] rounded-md font-bold">
                                      {m === 'Breakfast' ? '☕ B' : m === 'Lunch' ? '🍱 L' : m === 'Dinner' ? '🍲 D' : m}
                                    </span>
                                  ))}
                                </div>
                              )}
                              {day.stay && day.stay !== '-' && (
                                <div className="text-indigo-700 font-bold text-[11px] flex items-center gap-1 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-100">
                                  <Building2 className="w-3.5 h-3.5 text-indigo-600" /> {day.stay}
                                </div>
                              )}
                            </div>

                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 2: Cost Breakout & Transparent Money Split */}
                {selectedTripTab === 'breakout' && (
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                          <Coins className="w-5 h-5 text-emerald-600" /> Transparent Itemized Money Split
                        </h3>
                        <p className="text-xs text-gray-500 mt-1">Detailed cost declaration per traveller — zero hidden fees guaranteed.</p>
                      </div>
                      <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full border border-emerald-200">
                        100% Verified Split
                      </span>
                    </div>

                    <div className="bg-emerald-50/50 p-6 rounded-3xl border border-emerald-100 space-y-4">
                      <div className="grid grid-cols-1 gap-3">
                        {selectedTrip.costBreakdown && selectedTrip.costBreakdown.map((item: any, index: number) => (
                          <div key={index} className="bg-white p-4 rounded-2xl border border-emerald-100 flex justify-between items-center text-sm shadow-2xs">
                            <span className="flex items-center gap-2.5 font-bold text-gray-800">
                              <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-base">
                                {item.item.includes('Accommodation') || item.item.includes('Stay') ? '🏨' :
                                 item.item.includes('Transport') || item.item.includes('Transfers') ? '🚌' :
                                 item.item.includes('Food') || item.item.includes('Meals') ? '🍽️' :
                                 item.item.includes('Activities') || item.item.includes('Sightseeing') ? '🎡' : '🛡️'}
                              </span>
                              {item.item}
                            </span>
                            <span className="font-extrabold text-emerald-700 text-base">{item.cost}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-4 mt-2 border-t-2 border-emerald-200/80 flex justify-between items-center font-black text-gray-900 text-xl px-2">
                        <span>Total Package Price</span>
                        <span className="text-rose-600">{selectedTrip.price}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3: Inclusions & Exclusions */}
                {selectedTripTab === 'inclusions' && (
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-emerald-600" /> Package Inclusions & Exclusions
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {selectedTrip.inclusions && (
                        <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-3xl p-6">
                          <h4 className="font-extrabold text-emerald-900 text-sm mb-4 flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-emerald-600" /> What's Included:
                          </h4>
                          <ul className="space-y-3 text-xs text-emerald-950 font-semibold">
                            {(Array.isArray(selectedTrip.inclusions) ? selectedTrip.inclusions : selectedTrip.inclusions.split(',')).map((inc: string, i: number) => (
                              <li key={i} className="flex items-start gap-2.5 bg-white/80 p-2.5 rounded-xl border border-emerald-100">
                                <span className="text-emerald-600 font-extrabold text-sm">✓</span> {inc.trim()}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {selectedTrip.exclusions && (
                        <div className="bg-rose-50/70 border border-rose-200/80 rounded-3xl p-6">
                          <h4 className="font-extrabold text-rose-900 text-sm mb-4 flex items-center gap-2">
                            <XCircle className="w-5 h-5 text-rose-600" /> What's Excluded:
                          </h4>
                          <ul className="space-y-3 text-xs text-rose-950 font-semibold">
                            {(Array.isArray(selectedTrip.exclusions) ? selectedTrip.exclusions : selectedTrip.exclusions.split(',')).map((exc: string, i: number) => (
                              <li key={i} className="flex items-start gap-2.5 bg-white/80 p-2.5 rounded-xl border border-rose-100">
                                <span className="text-rose-500 font-extrabold text-sm">✕</span> {exc.trim()}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Bottom Booking Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 border-t border-gray-100 pt-6">
                  <button
                    onClick={() => setShowBookingModal(true)}
                    className="flex-1 bg-gradient-to-r from-rose-600 to-rose-500 text-white py-4 px-6 rounded-2xl font-bold hover:from-rose-700 hover:to-rose-600 transition-all shadow-lg shadow-rose-500/20 cursor-pointer flex items-center justify-center gap-2 text-base"
                  >
                    <Compass className="w-5 h-5" /> Book Trip Now ({selectedTrip.price})
                  </button>
                  <button
                    onClick={() => { setSelectedTrip(null); setActiveTab('requests'); setQuoteRequested(false); }}
                    className="flex-1 py-4 px-6 border border-gray-200 text-gray-800 rounded-2xl font-bold hover:bg-gray-50 transition-all cursor-pointer text-base"
                  >
                    Request Custom Quote
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {activeTab === 'home' && (
              <>
                {/* Search Bar */}
                <div className="px-3 md:px-8 lg:px-12 mt-3 md:mt-8">
                  <div className="max-w-4xl mx-auto bg-white/90 md:bg-white/60 backdrop-blur-xl border border-gray-200/80 shadow-md md:shadow-md rounded-2xl md:rounded-full p-2.5 md:p-2 transition-all">
                    
                    {/* MOBILE COMPACT SEARCH BAR */}
                    <div className="md:hidden space-y-2">
                      {/* Top Row: Where + Search Button */}
                      <div className="flex items-center gap-2 bg-slate-50/90 p-1.5 pl-3 rounded-xl border border-gray-200/80">
                        <MapPin className="w-4 h-4 text-rose-500 shrink-0 mr-1" />
                        <div className="flex-1 min-w-0">
                          <input 
                            type="text" 
                            placeholder="Search destinations..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearchExecute()}
                            className="w-full bg-transparent outline-none text-xs font-semibold text-gray-900 placeholder-gray-400"
                          />
                        </div>
                        <button 
                          onClick={handleSearchExecute}
                          className="bg-rose-600 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm active:scale-95 transition-all shrink-0 cursor-pointer"
                        >
                          <Search className="w-3.5 h-3.5" />
                          <span>Search</span>
                        </button>
                      </div>

                      {/* Bottom Row: 3 Compact Fields for Start Date, End Date, Budget */}
                      <div className="grid grid-cols-3 gap-1.5">
                        <div className="flex items-center gap-1 bg-slate-50/90 px-2 py-1.5 rounded-lg border border-gray-200/80 min-w-0">
                          <Calendar className="w-3 h-3 text-rose-500 shrink-0" />
                          <input 
                            type="date" 
                            min={todayStr}
                            max={maxFutureDateStr}
                            value={searchStartDate}
                            onChange={(e) => {
                              const valid = sanitizeDate(e.target.value, todayStr);
                              setSearchStartDate(valid);
                              if (searchEndDate && searchEndDate < valid) {
                                setSearchEndDate(valid);
                              }
                            }}
                            className="w-full bg-transparent outline-none text-[10px] font-medium text-gray-800 cursor-pointer p-0 border-0"
                          />
                        </div>

                        <div className="flex items-center gap-1 bg-slate-50/90 px-2 py-1.5 rounded-lg border border-gray-200/80 min-w-0">
                          <Calendar className="w-3 h-3 text-rose-500 shrink-0" />
                          <input 
                            type="date" 
                            min={searchStartDate || todayStr}
                            max={maxFutureDateStr}
                            value={searchEndDate}
                            onChange={(e) => {
                              const minVal = searchStartDate || todayStr;
                              const valid = sanitizeDate(e.target.value, minVal);
                              setSearchEndDate(valid);
                            }}
                            className="w-full bg-transparent outline-none text-[10px] font-medium text-gray-800 cursor-pointer p-0 border-0"
                          />
                        </div>

                        <div className="flex items-center gap-1 bg-slate-50/90 px-2 py-1.5 rounded-lg border border-gray-200/80 min-w-0">
                          <span className="text-[11px] font-bold text-rose-500 shrink-0">₹</span>
                          <input 
                            type="text" 
                            placeholder="Budget" 
                            value={searchBudget}
                            onChange={(e) => setSearchBudget(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearchExecute()}
                            className="w-full bg-transparent outline-none text-[10px] font-medium text-gray-800 placeholder-gray-400"
                          />
                        </div>
                      </div>
                    </div>

                    {/* DESKTOP FULL SEARCH BAR */}
                    <div className="hidden md:flex md:flex-row md:items-center gap-0">
                      
                      {/* Destination */}
                      <div className="flex-1 flex items-center pl-2 md:pl-4 pr-2 py-2 md:border-r border-gray-100 md:border-gray-200">
                        <MapPin className="w-5 h-5 text-rose-500 mr-3" />
                        <div className="flex flex-col w-full">
                          <span className="text-[10px] font-bold text-gray-800 uppercase tracking-wider">Where</span>
                          <input 
                            type="text" 
                            placeholder="Search destinations..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearchExecute()}
                            className="w-full bg-transparent outline-none text-sm md:text-base text-gray-900 placeholder-gray-500 font-medium"
                          />
                        </div>
                      </div>

                      {/* Start Date */}
                      <div className="flex-1 flex items-center pl-2 md:px-4 py-2 md:border-r border-gray-100 md:border-gray-200">
                        <Calendar className="w-5 h-5 text-rose-500 mr-3" />
                        <div className="flex flex-col w-full">
                          <span className="text-[10px] font-bold text-gray-800 uppercase tracking-wider">Start Date</span>
                          <input 
                            type="date" 
                            min={todayStr}
                            max={maxFutureDateStr}
                            value={searchStartDate}
                            onChange={(e) => {
                              const valid = sanitizeDate(e.target.value, todayStr);
                              setSearchStartDate(valid);
                              if (searchEndDate && searchEndDate < valid) {
                                setSearchEndDate(valid);
                              }
                            }}
                            className="w-full bg-transparent outline-none text-sm md:text-base text-gray-900 placeholder-gray-500 font-medium cursor-pointer"
                          />
                        </div>
                      </div>

                      {/* End Date */}
                      <div className="flex-1 flex items-center pl-2 md:px-4 py-2 md:border-r border-gray-100 md:border-gray-200">
                        <Calendar className="w-5 h-5 text-rose-500 mr-3" />
                        <div className="flex flex-col w-full">
                          <span className="text-[10px] font-bold text-gray-800 uppercase tracking-wider">End Date</span>
                          <input 
                            type="date" 
                            min={searchStartDate || todayStr}
                            max={maxFutureDateStr}
                            value={searchEndDate}
                            onChange={(e) => {
                              const minVal = searchStartDate || todayStr;
                              const valid = sanitizeDate(e.target.value, minVal);
                              setSearchEndDate(valid);
                            }}
                            className="w-full bg-transparent outline-none text-sm md:text-base text-gray-900 placeholder-gray-500 font-medium cursor-pointer"
                          />
                        </div>
                      </div>

                      {/* Budget */}
                      <div className="flex-1 flex items-center pl-2 md:px-4 py-2">
                        <div className="text-rose-500 font-bold mr-3 text-lg">₹</div>
                        <div className="flex flex-col w-full">
                          <span className="text-[10px] font-bold text-gray-800 uppercase tracking-wider">Budget</span>
                          <input 
                            type="text" 
                            placeholder="Add budget" 
                            value={searchBudget}
                            onChange={(e) => setSearchBudget(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearchExecute()}
                            className="w-full bg-transparent outline-none text-sm md:text-base text-gray-900 placeholder-gray-500 font-medium"
                          />
                        </div>
                      </div>

                      {/* Search Button */}
                      <button 
                        onClick={handleSearchExecute}
                        className="bg-rose-600/90 backdrop-blur-md border border-rose-500/50 shadow-lg text-white w-full md:w-auto px-6 py-3.5 rounded-2xl md:rounded-full font-bold hover:bg-rose-700 transition-all duration-300 hover:bg-rose-600 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1 flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-rose-100 shrink-0"
                      >
                        <Search className="w-5 h-5" />
                        <span>Search</span>
                      </button>
                    </div>

                  </div>
                </div>

                {/* Active Search Badge */}
                {(activeSearchQuery || activeSearchBudget || activeSearchStartDate || activeSearchEndDate) && (
                  <div className="px-4 md:px-8 lg:px-12 mt-4 animate-fadeIn">
                    <div className="max-w-4xl mx-auto flex items-center justify-between bg-rose-50 border border-rose-100 px-5 py-3 rounded-2xl shadow-sm text-sm text-rose-800">
                      <div className="flex items-center gap-2">
                        <Search className="w-4 h-4 text-rose-500" />
                        <span>
                          Showing results for: 
                          {activeSearchQuery && <span className="font-bold ml-1">"{activeSearchQuery}"</span>}
                          {activeSearchBudget && <span className="font-bold ml-1"> (Budget ≤ {activeSearchBudget})</span>}
                          {activeSearchStartDate && <span className="font-bold ml-1"> (From: {activeSearchStartDate})</span>}
                          {activeSearchEndDate && <span className="font-bold ml-1"> (To: {activeSearchEndDate})</span>}
                        </span>
                      </div>
                      <button 
                        onClick={handleClearSearch}
                        className="text-xs bg-rose-600 hover:bg-rose-700 text-white font-bold px-3 py-1.5 rounded-full transition-colors flex items-center gap-1 cursor-pointer shadow-sm shrink-0 ml-2"
                      >
                        Clear Search &times;
                      </button>
                    </div>
                  </div>
                )}

            {/* Quick Nearby Suggestions */}
            <div className="px-4 md:px-8 lg:px-12 mt-4">
              <div className="max-w-4xl mx-auto flex flex-wrap items-center gap-2.5 text-xs text-gray-500 bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/60 p-3.5 rounded-2xl border border-gray-100 shadow-sm">
                <span className="font-bold text-gray-700 flex items-center gap-1.5 whitespace-nowrap">
                  <Compass className="w-4 h-4 text-rose-500" /> 
                  Places near {userLocation ? userLocation.split(',')[0] : 'you'}:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {getNearbySuggestions(userLocation).map((place) => (
                    <button
                      key={place}
                      onClick={() => {
                        setSearchQuery(place);
                        setActiveSearchQuery(place);
                      }}
                      className={`px-3 py-1 rounded-full transition-all border font-medium cursor-pointer ${
                        activeSearchQuery === place
                          ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                          : 'bg-white/80 backdrop-blur-md hover:bg-rose-50/80 border-gray-200 hover:border-rose-200 text-gray-700 hover:text-rose-600'
                      }`}
                    >
                      {place}
                    </button>
                  ))}
                  {(searchQuery || activeSearchQuery) && (
                    <button
                      onClick={handleClearSearch}
                      className="px-3 py-1 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold text-xs cursor-pointer"
                    >
                      Clear &times;
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Category Chips */}
            <div className="px-4 md:px-8 lg:px-12 mt-6 md:mt-8">
              <div className="flex overflow-x-auto md:flex-wrap md:justify-center gap-3 pb-2 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                {['All', 'Spiritual/Tirth', 'Beach', 'Mountains', 'Budget', 'Group Trips'].map((category) => (
                  <button 
                    key={category}
                    onClick={() => {
                      if (category === 'Group Trips') {
                        setActiveTab('groups');
                      } else {
                        setActiveCategory(category);
                      }
                    }}
                    className={`whitespace-nowrap px-5 py-2 md:py-2.5 md:px-6 rounded-full text-sm md:text-base font-medium transition-colors shadow-sm border ${
                      activeCategory === category
                        ? 'bg-gray-900 text-white border-gray-900'
                        : category === 'Spiritual/Tirth'
                        ? 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100'
                        : 'bg-white/80 backdrop-blur-md text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Trips Near You (Location Based) */}
            {!isLocating && userLocation && userLocation !== "Location disabled" && filteredNearYouTrips.length > 0 && (
              <section className="mt-8 md:mt-12 px-4 md:px-8 lg:px-12">
                <div className="flex justify-between items-end mb-4 md:mb-6">
                  <div>
                    <h2 className="text-xl md:text-3xl font-bold tracking-tight">Trips Near You</h2>
                    <p className="text-sm text-gray-500 mt-1">Starting from {userLocation.split(',')[0]}</p>
                  </div>
                  <button className="text-sm md:text-base font-medium text-rose-600 hover:text-rose-700">See all</button>
                </div>
                
                <div className="flex overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 pb-4 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                  {filteredNearYouTrips.map((item) => (
                    <div key={`near-${item.id}`} className="w-64 sm:w-auto flex-shrink-0 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 overflow-hidden hover:shadow-md transition-shadow cursor-pointer group" onClick={() => handleTripClick(item)}>
                      <div className="h-40 bg-gray-200 relative overflow-hidden">
                        <img 
                          src={getImageUrl(item.img)} 
                          alt={item.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3 left-3 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-gray-800 flex items-center gap-1">
                          <Navigation className="w-3 h-3 text-rose-500" /> Nearby
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-lg leading-tight text-gray-900 mb-1">{item.title}</h3>
                        <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium mb-3 bg-emerald-50 w-fit px-2 py-1 rounded-md">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>Verified Agency</span>
                        </div>
                        <div className="text-gray-900 font-bold">
                          {item.price} <span className="text-sm font-normal text-gray-500">/person</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Featured Trips (Including Tirth) */}
            <section className="mt-8 md:mt-12 px-4 md:px-8 lg:px-12">
              <div className="flex justify-between items-end mb-4 md:mb-6">
                <h2 className="text-xl md:text-3xl font-bold tracking-tight">Featured & Spiritual</h2>
                <button className="text-sm md:text-base font-medium text-rose-600 hover:text-rose-700">See all</button>
              </div>
              
              <div className="flex overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 pb-4 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                {filteredFeaturedTrips.length > 0 ? (
                  filteredFeaturedTrips.map((item) => (
                    <div key={item.id} className="w-72 sm:w-auto flex-shrink-0 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 overflow-hidden hover:shadow-md transition-shadow cursor-pointer group" onClick={() => handleTripClick(item)}>
                      <div className="h-48 md:h-56 bg-gray-200 relative overflow-hidden">
                        <img 
                          src={getImageUrl(item.img)} 
                          alt={item.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white/90 backdrop-blur-md transition-colors">
                          <Star className="w-4 h-4 text-gray-700" />
                        </button>
                        {item.type === 'Spiritual' && (
                          <div className="absolute top-3 left-3 bg-orange-500 text-white px-2.5 py-1 rounded-md text-xs font-bold shadow-sm">
                            Tirth Yatra
                          </div>
                        )}
                      </div>
                      <div className="p-4 md:p-5">
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-bold text-lg md:text-xl leading-tight text-gray-900">{item.title}</h3>
                          <div className="flex items-center gap-1 text-sm font-medium">
                            <Star className="w-3.5 h-3.5 fill-current text-yellow-400" />
                            <span>{item.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs md:text-sm text-emerald-600 font-medium mb-4 bg-emerald-50 w-fit px-2.5 py-1 rounded-md">
                          <ShieldCheck className="w-4 h-4" />
                          <span>Verified Agency</span>
                        </div>
                        <div className="text-gray-900 font-bold md:text-lg">
                          {item.price} <span className="text-sm font-normal text-gray-500">/person</span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full py-8 text-center text-gray-500 font-medium">
                    No trips found for this category.
                  </div>
                )}
              </div>
            </section>

            {/* Group Trips */}
            {filteredGroupTrips.length > 0 && (
              <section className="mt-8 md:mt-12 mb-12 px-4 md:px-8 lg:px-12">
                <div className="flex justify-between items-end mb-4 md:mb-6">
                  <h2 className="text-xl md:text-3xl font-bold tracking-tight">Join a Group Trip</h2>
                  <button className="text-sm md:text-base font-medium text-rose-600 hover:text-rose-700">See all</button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                  {filteredGroupTrips.map((group, i) => (
                    <div key={i} className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 p-4 md:p-5 flex flex-col sm:flex-row gap-4 md:gap-6 hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden" onClick={() => { setActiveTab('groups'); setSelectedGroupTrip({...mockGroupTripDetails, ...group, coTravellers: generateCoTravellers(group.id)}); }}>
                    {group.type === 'Spiritual' && (
                      <div className="absolute top-0 right-0 bg-orange-100 text-orange-800 text-[10px] font-bold px-3 py-1 rounded-bl-lg z-10">
                        SPIRITUAL GROUP
                      </div>
                    )}
                    <div className="w-full sm:w-32 md:w-40 h-40 sm:h-auto rounded-xl bg-gray-200 overflow-hidden flex-shrink-0">
                      <img 
                        src={getImageUrl(group.img)} 
                        alt={group.dest} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mt-2 sm:mt-0">
                          <h3 className="font-bold text-lg md:text-xl text-gray-900">{group.dest} Group</h3>
                        </div>
                        <div className="mt-3 space-y-2">
                          <div className="flex items-center gap-2 text-sm md:text-base text-gray-600">
                            <Users className="w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                            <span>{group.size} people</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm md:text-base text-gray-600">
                            <Calendar className="w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                            <span>{group.dates}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-100">
                        <div className="font-bold text-gray-900 md:text-lg">{group.budget}</div>
                        <button className="px-5 py-2 md:px-6 md:py-2.5 bg-gray-900 text-white text-sm md:text-base font-medium rounded-xl hover:bg-gray-800 transition-colors" onClick={(e) => { e.stopPropagation(); setActiveTab('groups'); setSelectedGroupTrip({...mockGroupTripDetails, ...group, coTravellers: generateCoTravellers(group.id)}); }}>
                          Join Group
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
            )}
              </>
            )}

        {activeTab === 'explore' && (
          <div className="px-4 md:px-8 lg:px-12 py-8">
            {!selectedDestination ? (
              <>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">Explore Destinations</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {['Kerala', 'Rajasthan', 'Uttarakhand', 'Himachal', 'Meghalaya', 'Andaman', 'Sikkim', 'Kashmir'].map((dest, i) => (
                    <div key={i} className="relative h-48 rounded-2xl overflow-hidden group cursor-pointer" onClick={() => setSelectedDestination(dest)}>
                      <img 
                        src={getImageUrl(dest)} 
                        alt={dest} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                        <h3 className="text-white font-bold text-lg">{dest}</h3>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="max-w-6xl mx-auto">
                <button onClick={() => setSelectedDestination(null)} className="text-gray-500 hover:text-gray-900 mb-6 flex items-center gap-2 font-medium">
                  &larr; Back to Destinations
                </button>
                
                <div className="mb-8 relative h-64 md:h-80 rounded-3xl overflow-hidden">
                  <img src={getImageUrl(selectedDestination)} alt={selectedDestination} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Discover {selectedDestination}</h2>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">Popular Trips in {selectedDestination}</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { id: `dest-1`, title: `${selectedDestination} Explorer`, rating: 4.8, price: '₹22,000', img: `${selectedDestination}1`, type: 'Adventure' },
                    { id: `dest-2`, title: `Highlights of ${selectedDestination}`, rating: 4.6, price: '₹18,500', img: `${selectedDestination}2`, type: 'Sightseeing' },
                    { id: `dest-3`, title: `${selectedDestination} Backpacking`, rating: 4.9, price: '₹12,000', img: `${selectedDestination}3`, type: 'Backpacking' },
                    { id: `dest-4`, title: `Luxury ${selectedDestination}`, rating: 4.7, price: '₹45,000', img: `${selectedDestination}4`, type: 'Luxury' }
                  ].map((trip) => (
                    <div key={trip.id} className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 overflow-hidden hover:shadow-md transition-shadow cursor-pointer group" onClick={() => { setActiveTab('home'); handleTripClick(trip); }}>
                      <div className="h-48 bg-gray-200 relative overflow-hidden">
                        <img 
                          src={getImageUrl(trip.img)} 
                          alt={trip.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <button className="absolute top-3 right-3 p-2 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/90 rounded-full text-gray-400 hover:text-rose-500 transition-colors">
                          <Heart className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="p-4">
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-bold text-gray-900 line-clamp-1">{trip.title}</h3>
                          <div className="flex items-center gap-1 text-sm font-bold text-yellow-600 bg-yellow-50 px-1.5 py-0.5 rounded">
                            <Star className="w-3 h-3 fill-current" /> {trip.rating}
                          </div>
                        </div>
                        <div className="text-gray-500 text-sm mb-3">{trip.type}</div>
                        <div className="font-bold text-lg text-gray-900">{trip.price}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'groups' && (
          <div className="px-4 md:px-8 lg:px-12 py-8">
            {isCreatingGroup ? (
              <div className="max-w-3xl mx-auto">
                <button onClick={() => setIsCreatingGroup(false)} className="text-gray-500 hover:text-gray-900 mb-6 flex items-center gap-2 font-medium">
                  &larr; Back to Groups
                </button>
                <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 p-6 md:p-8">
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">Create a Group Trip</h2>
                  <p className="text-gray-600 mb-8">Plan a trip and invite others to join you.</p>
                  
                  <form className="space-y-6" onSubmit={(e) => {
                    e.preventDefault();
                    let formattedDates = 'TBD';
                    if (createGroupForm.startDate && createGroupForm.endDate) {
                      try {
                        const sDate = new Date(createGroupForm.startDate);
                        const eDate = new Date(createGroupForm.endDate);
                        formattedDates = `${sDate.getDate()} ${sDate.toLocaleString('default', { month: 'short' })} - ${eDate.getDate()} ${eDate.toLocaleString('default', { month: 'short' })}`;
                      } catch (err) {
                        formattedDates = `${createGroupForm.startDate} to ${createGroupForm.endDate}`;
                      }
                    }
                    const newGroup = {
                      id: Date.now(),
                      title: createGroupForm.title || 'New Group Trip',
                      dest: createGroupForm.destination || 'Unknown',
                      size: `1/${createGroupForm.maxMembers || '10'}`,
                      dates: formattedDates,
                      startDate: createGroupForm.startDate || '',
                      endDate: createGroupForm.endDate || '',
                      budget: createGroupForm.budget || 'TBD',
                      img: 'mountain',
                      type: 'Adventure',
                      price: createGroupForm.budget || 'TBD'
                    };
                    setGroupTrips([newGroup, ...groupTrips]);
                    setIsCreatingGroup(false);
                    setCreateGroupForm({ title: '', destination: '', startDate: '', endDate: '', date: '', duration: '', budget: '', maxMembers: '', description: '' });
                  }}>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Trip Title</label>
                      <input type="text" required placeholder="e.g., Weekend in Gokarna" value={createGroupForm.title} onChange={e => setCreateGroupForm({...createGroupForm, title: e.target.value})} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
                        <input type="text" required placeholder="e.g., Gokarna" value={createGroupForm.destination} onChange={e => setCreateGroupForm({...createGroupForm, destination: e.target.value})} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                        <input 
                          type="date" 
                          required 
                          min={todayStr}
                          max={maxFutureDateStr}
                          value={createGroupForm.startDate} 
                          onChange={e => {
                            const valid = sanitizeDate(e.target.value, todayStr);
                            setCreateGroupForm(prev => ({
                              ...prev, 
                              startDate: valid,
                              ...(prev.endDate && prev.endDate < valid ? { endDate: valid } : {})
                            }));
                          }} 
                          className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                        <input 
                          type="date" 
                          required 
                          min={createGroupForm.startDate || todayStr}
                          max={maxFutureDateStr}
                          value={createGroupForm.endDate} 
                          onChange={e => {
                            const minVal = createGroupForm.startDate || todayStr;
                            const valid = sanitizeDate(e.target.value, minVal);
                            setCreateGroupForm(prev => ({ ...prev, endDate: valid }));
                          }} 
                          className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" 
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Budget (per person)</label>
                        <input type="text" required placeholder="e.g., ₹8,500" value={createGroupForm.budget} onChange={e => setCreateGroupForm({...createGroupForm, budget: e.target.value})} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Max Members</label>
                        <input type="number" required min="2" placeholder="e.g., 12" value={createGroupForm.maxMembers} onChange={e => setCreateGroupForm({...createGroupForm, maxMembers: e.target.value})} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Trip Description</label>
                      <textarea rows={4} required placeholder="Describe the vibe, itinerary, and what kind of travelers you're looking for..." value={createGroupForm.description} onChange={e => setCreateGroupForm({...createGroupForm, description: e.target.value})} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500"></textarea>
                    </div>
                    <button type="submit" className="w-full bg-rose-600/90 backdrop-blur-md border border-rose-500/50 shadow-lg text-white py-4 rounded-xl font-bold text-lg hover:bg-rose-700 transition-all duration-300 hover:bg-rose-600 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1">
                      Create Group Trip
                    </button>
                  </form>
                </div>
              </div>
            ) : !selectedGroupTrip ? (
              <>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight">All Group Trips</h2>
                  <button onClick={() => setIsCreatingGroup(true)} className="bg-rose-600/90 backdrop-blur-md border border-rose-500/50 shadow-lg text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-rose-700 transition-all duration-300 hover:bg-rose-600 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1">Create Group</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {groupTrips.map((trip, i) => (
                    <div key={trip.id} className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 overflow-hidden hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedGroupTrip({...mockGroupTripDetails, ...trip, coTravellers: generateCoTravellers(trip.id)})}>
                      <div className="h-48 bg-gray-200 relative">
                        <img 
                          src={getImageUrl(trip.img)} 
                          alt="Group Trip" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3 right-3 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/90 px-2 py-1 rounded-md text-xs font-bold text-gray-800">
                          Filling Fast
                        </div>
                      </div>
                      <div className="p-5">
                        <h3 className="font-bold text-xl text-gray-900 mb-2">{trip.title}</h3>
                        <div className="space-y-2 mb-4">
                          <div className="flex items-center gap-2 text-gray-600 text-sm">
                            <Users className="w-4 h-4" /> <span>{trip.size} spots filled</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600 text-sm">
                            <Calendar className="w-4 h-4" /> <span>{trip.dates}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                          <div className="font-bold text-lg">{trip.budget}</div>
                          <button className="text-rose-600 font-medium hover:text-rose-700" onClick={(e) => { e.stopPropagation(); setSelectedGroupTrip({...mockGroupTripDetails, ...trip, coTravellers: generateCoTravellers(trip.id)}); }}>View Details</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="max-w-4xl mx-auto">
                <button onClick={() => { setSelectedGroupTrip(null); setTripStatus('upcoming'); setRatings({}); }} className="text-gray-500 hover:text-gray-900 mb-6 flex items-center gap-2 font-medium">
                  &larr; Back to Groups
                </button>
                
                <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 overflow-hidden mb-8">
                  <div className="h-64 bg-gray-200 relative">
                    <img src={getImageUrl(selectedGroupTrip.img || "grouptrip")} alt="Group Trip" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    {tripStatus === 'completed' && (
                      <div className="absolute top-4 left-4 bg-emerald-500 text-white px-3 py-1 rounded-lg font-bold shadow-sm">
                        Trip Completed
                      </div>
                    )}
                  </div>
                  <div className="p-6 md:p-8">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6 gap-4">
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{selectedGroupTrip.title}</h2>
                        <div className="flex items-center gap-4 text-gray-600 text-sm">
                          <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Next Weekend</span>
                          <span className="flex items-center gap-1"><Users className="w-4 h-4" /> 5 spots left (out of 12)</span>
                        </div>
                      </div>
                      <div className="text-left md:text-right">
                        <div className="font-bold text-2xl text-gray-900">₹8,500</div>
                        <div className="text-sm text-gray-500">per person</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mb-8 p-4 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/40 backdrop-blur-sm border border-white/40 shadow-sm rounded-xl border border-gray-100">
                      <div className="flex-1">
                        <div className="text-sm text-gray-500">Organized by</div>
                        <div className="font-bold text-gray-900 flex items-center gap-1">
                          {selectedGroupTrip.agency.name}
                          <span className="flex items-center text-yellow-500 text-sm ml-2"><Star className="w-4 h-4 fill-current" /> {selectedGroupTrip.agency.rating}</span>
                        </div>
                      </div>
                      <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 transition-colors">View Profile</button>
                    </div>

                    <div className="mb-8">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">Trip Overview</h3>
                      <p className="text-gray-600 leading-relaxed">{selectedGroupTrip.overview}</p>
                    </div>

                    <div className="mb-8 relative p-6 -mx-4 sm:mx-0 sm:rounded-3xl bg-gradient-to-br from-rose-50/80 via-slate-50/80 to-orange-50/80 overflow-hidden border border-white/60 shadow-sm">
                      <div className="absolute top-0 left-0 w-64 h-64 bg-rose-200/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                      <div className="absolute bottom-0 right-0 w-64 h-64 bg-orange-200/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-8 relative z-10">Itinerary</h3>
                      <div className="space-y-8 relative z-10 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-transparent before:via-rose-200 before:to-transparent">
                        {selectedGroupTrip.itinerary.map((item: any, index: number) => (
                          <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-gradient-to-br from-rose-400 to-rose-600 text-white font-bold shadow-lg shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                              {item.day}
                            </div>
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white/40 backdrop-blur-md p-5 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.05)] group-hover:bg-white/60 group-hover:shadow-[0_8px_32px_rgba(225,29,72,0.1)] group-hover:-translate-y-1 transition-all duration-500">
                              <h4 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h4>
                              <p className="text-sm text-gray-700 leading-relaxed">{item.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-8">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">Cost Breakdown</h3>
                      <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/40 backdrop-blur-sm border border-white/40 shadow-sm rounded-xl border border-gray-100 p-4 md:p-6">
                        <div className="space-y-3 mb-4">
                          {selectedGroupTrip.costBreakdown.map((item: any, index: number) => (
                            <div key={index} className="flex justify-between items-center text-sm md:text-base">
                              <span className="text-gray-600">{item.item}</span>
                              <span className="font-medium text-gray-900">{item.cost}</span>
                            </div>
                          ))}
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                          <span className="font-bold text-gray-900">Total</span>
                          <span className="font-bold text-xl text-rose-600">₹8,500</span>
                        </div>
                      </div>
                    </div>

                    <div className="mb-8">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-gray-900">Co-Travellers ({selectedGroupTrip.coTravellers.length})</h3>
                        <div className="text-xs md:text-sm text-gray-500 bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 px-3 py-1 rounded-full">Phone numbers hidden for privacy</div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {selectedGroupTrip.coTravellers.map((traveller: any) => (
                          <div key={traveller.id} className="flex flex-col p-4 border border-gray-100 rounded-xl bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-4 mb-3">
                              <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold overflow-hidden flex-shrink-0">
                                <img src={traveller.photo || getImageUrl(traveller.name)} alt={traveller.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              </div>
                              <div className="flex-1">
                                <div className="font-bold text-gray-900">{traveller.name}</div>
                                <div className="text-sm text-gray-500">{traveller.gender}, {traveller.age} yrs</div>
                              </div>
                            </div>
                            
                            {tripStatus === 'completed' && (
                              <div className="mt-2 pt-3 border-t border-gray-50">
                                <div className="text-xs text-gray-500 mb-1">Rate {traveller.name}</div>
                                <div className="flex gap-1">
                                  {[1, 2, 3, 4, 5].map(star => (
                                    <button 
                                      key={star} 
                                      onClick={() => setRatings({...ratings, [traveller.id]: star})}
                                      className={`${ratings[traveller.id] >= star ? 'text-yellow-400' : 'text-gray-300'} hover:text-yellow-400 transition-colors`}
                                    >
                                      <Star className={`w-5 h-5 ${ratings[traveller.id] >= star ? 'fill-current' : ''}`} />
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {tripStatus === 'completed' && (
                      <div className="mb-8 p-6 bg-rose-50 rounded-2xl border border-rose-100">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Rate the Agency</h3>
                        <p className="text-sm text-gray-600 mb-4">How was your experience with {selectedGroupTrip.agency.name}?</p>
                        <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map(star => (
                            <button 
                              key={star} 
                              onClick={() => setRatings({...ratings, agency: star})}
                              className={`${ratings.agency >= star ? 'text-yellow-400' : 'text-gray-300'} hover:text-yellow-400 transition-colors`}
                            >
                              <Star className={`w-8 h-8 ${ratings.agency >= star ? 'fill-current' : ''}`} />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-4 border-t border-gray-100 pt-6">
                      {tripStatus === 'upcoming' ? (
                        <>
                          <button 
                            onClick={() => { if (!selectedGroupTrip.isJoined) setShowJoinModal(true); }}
                            disabled={selectedGroupTrip.isJoined}
                            className={`flex-1 py-3 px-4 rounded-xl font-bold transition-colors ${selectedGroupTrip.isJoined ? 'bg-green-600 text-white cursor-not-allowed opacity-90' : 'bg-gray-900 text-white hover:bg-gray-800'}`}
                          >
                            {selectedGroupTrip.isJoined ? 'Joined Trip!' : 'Join Trip'}
                          </button>
                          <button 
                            onClick={() => setTripStatus('completed')} 
                            className="flex-1 py-3 px-4 border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 transition-colors"
                          >
                            Mark as Completed (Demo)
                          </button>
                        </>
                      ) : (
                        <button 
                          onClick={() => {
                            alert('Ratings submitted successfully!');
                            setTripStatus('upcoming');
                            setSelectedGroupTrip(null);
                            setRatings({});
                          }} 
                          className="flex-1 bg-rose-600/90 backdrop-blur-md border border-rose-500/50 shadow-lg text-white py-3 px-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 hover:bg-rose-600 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1"
                        >
                          Submit All Ratings
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="px-4 md:px-8 lg:px-12 py-8 max-w-4xl mx-auto">
            {/* Top Toggle */}
            <div className="flex justify-center mb-8">
              <div className="bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 p-1 rounded-xl inline-flex">
                <button 
                  onClick={() => { setRequestTab('new'); setOpenedRequest(null); }}
                  className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-colors ${requestTab === 'new' ? 'bg-white/80 backdrop-blur-md text-gray-900 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-white/60' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  Post New Request
                </button>
                <button 
                  onClick={() => { setRequestTab('sent'); }}
                  className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-colors ${requestTab === 'sent' ? 'bg-white/80 backdrop-blur-md text-gray-900 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-white/60' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  Sent Requests
                </button>
              </div>
            </div>

            {requestTab === 'new' && (
              <div>
                {quoteRequested ? (
                  <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 p-8 md:p-12 text-center h-full flex flex-col justify-center">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <ShieldCheck className="w-10 h-10" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 text-gray-900">Request Sent Successfully!</h2>
                    <p className="text-gray-600 mb-8 max-w-md mx-auto">
                      Your trip request has been sent to our verified travel agencies. You will start receiving custom quotes in your notifications soon.
                    </p>
                    <button 
                      onClick={() => setQuoteRequested(false)} 
                      className="bg-gray-900 text-white py-3 px-8 rounded-xl font-bold hover:bg-gray-800 transition-colors"
                    >
                      Post Another Request
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-6 text-center">
                      <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">Post a New Request</h2>
                      <p className="text-gray-600">Tell us where you want to go, and verified agencies will send you custom quotes.</p>
                    </div>
                    
                    <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 p-6 md:p-8">
                      <form className="space-y-6" onSubmit={(e) => { 
                        e.preventDefault(); 
                        const newReq = {
                          id: Date.now(),
                          destination: requestForm.destination || 'Unknown Destination',
                          date: requestForm.date || 'Flexible',
                          people: parseInt(requestForm.people) || 1,
                          budget: requestForm.budget || 'Not specified',
                          status: 'Pending',
                          timestamp: 'Just now',
                          requirements: requestForm.requirements || 'None',
                          quotes: []
                        };
                        setSentRequests([newReq, ...sentRequests]);
                        
                        const newAgencyReq = {
                          id: newReq.id,
                          name: userProfile.name,
                          destination: newReq.destination,
                          date: newReq.date,
                          people: newReq.people,
                          budget: newReq.budget,
                          requirements: newReq.requirements,
                          timestamp: 'Just now',
                          status: 'New'
                        };
                        setAgencyRequests([newAgencyReq, ...agencyRequests]);

                        setQuoteRequested(true); 
                        setRequestForm({ destination: '', date: '', people: '', budget: '', requirements: '' });
                      }}>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Where do you want to go?</label>
                          <input type="text" required placeholder="e.g., Bali, Indonesia" value={requestForm.destination} onChange={e => setRequestForm({...requestForm, destination: e.target.value})} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">When?</label>
                            <input 
                              type="date" 
                              required 
                              min={todayStr}
                              max={maxFutureDateStr}
                              value={requestForm.date} 
                              onChange={e => {
                                const valid = sanitizeDate(e.target.value, todayStr);
                                setRequestForm(prev => ({ ...prev, date: valid }));
                              }} 
                              className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 text-gray-700" 
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">How many people?</label>
                            <input type="number" required min="1" placeholder="2" value={requestForm.people} onChange={e => setRequestForm({...requestForm, people: e.target.value})} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Budget (per person)</label>
                          <input type="text" placeholder="e.g., ₹20,000" value={requestForm.budget} onChange={e => setRequestForm({...requestForm, budget: e.target.value})} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Any special requirements?</label>
                          <textarea rows={4} placeholder="e.g., Need vegetarian food, prefer 4-star hotels..." value={requestForm.requirements} onChange={e => setRequestForm({...requestForm, requirements: e.target.value})} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500"></textarea>
                        </div>
                        <button type="submit" className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-colors">
                          Get Quotes from Agencies
                        </button>
                      </form>
                    </div>
                  </>
                )}
              </div>
            )}

            {requestTab === 'sent' && (
              <div>
                {openedRequest ? (
                  <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 overflow-hidden">
                    {selectedQuote ? (
                      <div>
                        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                          <div>
                            <button onClick={() => setSelectedQuote(null)} className="text-gray-500 hover:text-gray-900 mb-4 flex items-center gap-2 font-medium text-sm">
                              &larr; Back to Quotes
                            </button>
                            <h2 className="text-2xl font-bold text-gray-900">{selectedQuote.agency}</h2>
                            <div className="flex items-center gap-1 text-sm font-bold text-yellow-600 mt-2">
                              <Star className="w-4 h-4 fill-current" /> {selectedQuote.rating}
                            </div>
                          </div>
                          <div className="text-left md:text-right">
                            <div className="text-sm text-gray-500 mb-1">Total Price</div>
                            <div className="text-3xl font-bold text-gray-900">{selectedQuote.price}</div>
                          </div>
                        </div>
                        
                        <div className="p-6 space-y-8">
                          <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-3">Message from Agency</h3>
                            <div className="bg-rose-50 p-4 rounded-xl text-gray-700 leading-relaxed">
                              "{selectedQuote.message}"
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-emerald-500" /> Inclusions
                              </h3>
                              <ul className="space-y-2">
                                {selectedQuote.inclusions?.map((item: string, i: number) => (
                                  <li key={i} className="flex items-start gap-2 text-gray-700">
                                    <span className="text-emerald-500 font-bold mt-0.5">✓</span> {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            
                            <div>
                              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                                <span className="w-5 h-5 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-xs font-bold">X</span> Exclusions
                              </h3>
                              <ul className="space-y-2">
                                {selectedQuote.exclusions?.map((item: string, i: number) => (
                                  <li key={i} className="flex items-start gap-2 text-gray-700">
                                    <span className="text-red-500 font-bold mt-0.5">×</span> {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          
                          {/* AI Price Analysis */}
                          <div className="mt-8 bg-blue-50/50 rounded-2xl p-5 border border-blue-100 flex items-start gap-4">
                            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                            </div>
                            <div>
                              <h4 className="text-base font-bold text-blue-900 mb-1 flex items-center gap-2">
                                AI Price Analysis
                                <span className="px-2.5 py-0.5 bg-blue-100 text-blue-700 text-[10px] rounded-full uppercase tracking-wider font-bold">Fair Price</span>
                              </h4>
                              <p className="text-blue-800/80 text-sm leading-relaxed font-medium">
                                Based on current market rates and your requested amenities, this quote of {selectedQuote.price} is highly competitive. It is approximately 5% below the average market price for similar packages in {openedRequest.destination}, making it a very attractive offer.
                              </p>
                            </div>
                          </div>
                          
                          <div className="pt-6 mt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
                            <button 
                              onClick={() => setShowMessageModal(selectedQuote.id || 1)}
                              className="flex-1 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 transition-colors"
                            >
                              Message Agency
                            </button>
                            <button 
                              onClick={() => {
                                // Add to traveller bookings
                                const newTravellerBooking = {
                                  id: Date.now(),
                                  destination: openedRequest.destination,
                                  date: openedRequest.date,
                                  people: openedRequest.people,
                                  price: selectedQuote.price.replace(/[^0-9]/g, ''),
                                  status: 'Upcoming',
                                  img: 'travel',
                                  agency: selectedQuote.agency
                                };
                                setTravellerBookingsList([newTravellerBooking, ...travellerBookingsList]);

                                // Add to agency bookings
                                const newAgencyBooking = {
                                  id: Date.now() + 1,
                                  name: userProfile.name,
                                  destination: openedRequest.destination,
                                  date: openedRequest.date,
                                  people: openedRequest.people,
                                  price: selectedQuote.price.replace(/[^0-9]/g, ''),
                                  status: 'Confirmed',
                                  bookedAt: 'Just now',
                                  requirements: openedRequest.requirements
                                };
                                setAgencyBookingsList([newAgencyBooking, ...agencyBookingsList]);
                                setAgencyBookings(agencyBookings + 1);
                                setAgencyRevenue(agencyRevenue + parseInt(selectedQuote.price.replace(/[^0-9]/g, '')));

                                // Remove from sent requests
                                setSentRequests(sentRequests.filter(sr => sr.id !== openedRequest.id));
                                
                                alert('Quote accepted successfully! Booking confirmed.');
                                setSelectedQuote(null);
                                setOpenedRequest(null);
                                setActiveProfileSection('bookings');
                              }}
                              className="flex-1 bg-rose-600/90 backdrop-blur-md border border-rose-500/50 shadow-lg text-white py-3 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 hover:bg-rose-600 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1"
                            >
                              Accept Quote
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="p-6 border-b border-gray-100">
                          <button onClick={() => setOpenedRequest(null)} className="text-gray-500 hover:text-gray-900 mb-4 flex items-center gap-2 font-medium">
                            &larr; Back to Sent Requests
                          </button>
                          <div className="flex justify-between items-start">
                            <div>
                              <h2 className="text-2xl font-bold text-gray-900 mb-1">{openedRequest.destination}</h2>
                              <p className="text-gray-500 text-sm">Requested {openedRequest.timestamp}</p>
                            </div>
                            <span className={`text-sm font-bold px-3 py-1.5 rounded-lg ${openedRequest.status.includes('Quotes') ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                              {openedRequest.status}
                            </span>
                          </div>
                        </div>
                        
                        <div className="p-6 bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 grid grid-cols-2 gap-4 border-b border-gray-100">
                          <div>
                            <div className="text-xs text-gray-500 font-medium mb-1 uppercase tracking-wider">Date</div>
                            <div className="font-medium text-gray-900 flex items-center gap-2"><Calendar className="w-4 h-4 text-rose-500" /> {openedRequest.date}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 font-medium mb-1 uppercase tracking-wider">Travelers</div>
                            <div className="font-medium text-gray-900 flex items-center gap-2"><Users className="w-4 h-4 text-rose-500" /> {openedRequest.people}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 font-medium mb-1 uppercase tracking-wider">Budget</div>
                            <div className="font-medium text-gray-900">{openedRequest.budget}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 font-medium mb-1 uppercase tracking-wider">Requirements</div>
                            <div className="font-medium text-gray-900">{openedRequest.requirements}</div>
                          </div>
                        </div>

                        <div className="p-6">
                          <h3 className="text-lg font-bold text-gray-900 mb-4">Quotes Received</h3>
                          {openedRequest.quotes && openedRequest.quotes.length > 0 ? (
                            <div className="space-y-4">
                              {openedRequest.quotes.map((quote: any, idx: number) => (
                                <div key={idx} className="border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-rose-200 transition-colors cursor-pointer" onClick={() => setSelectedQuote(quote)}>
                                  <div>
                                    <h4 className="font-bold text-gray-900">{quote.agency}</h4>
                                    <div className="flex items-center gap-1 text-sm font-bold text-yellow-600 mt-1">
                                      <Star className="w-3 h-3 fill-current" /> {quote.rating}
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                                    <div className="font-bold text-xl text-gray-900">{quote.price}</div>
                                    <button className="bg-rose-50 text-rose-600 px-4 py-2 rounded-lg font-bold text-sm hover:bg-rose-100 transition-colors" onClick={(e) => { e.stopPropagation(); setSelectedQuote(quote); }}>
                                      View Quote
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="text-center py-8 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/40 backdrop-blur-sm border border-white/40 shadow-sm rounded-xl border border-gray-100 border-dashed">
                              <p className="text-gray-500 font-medium">Agencies are currently reviewing your request.</p>
                              <p className="text-sm text-gray-400 mt-1">You'll be notified when a quote arrives.</p>
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6 text-center">Your Sent Requests</h2>
                    <div className="space-y-4">
                      {sentRequests.map(req => (
                        <div key={req.id} onClick={() => setOpenedRequest(req)} className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 p-5 md:p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-rose-200 transition-all cursor-pointer group">
                          <div className="flex justify-between items-start mb-4">
                            <h3 className="font-bold text-xl text-gray-900 group-hover:text-rose-600 transition-colors">{req.destination}</h3>
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${req.status.includes('Quotes') ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                              {req.status}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-3 text-sm text-gray-600 mb-4">
                            <div className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-gray-400" /> {req.date}</div>
                            <div className="flex items-center gap-1.5"><Users className="w-4 h-4 text-gray-400" /> {req.people} Travelers</div>
                            <div className="flex items-center gap-1.5 col-span-2"><strong>Budget:</strong> {req.budget}</div>
                          </div>
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-rose-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">View Details &rarr;</span>
                            <span className="text-xs text-gray-400 font-medium">{req.timestamp}</span>
                          </div>
                        </div>
                      ))}
                      {sentRequests.length === 0 && (
                        <div className="text-center py-12 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/40 backdrop-blur-sm border border-white/40 shadow-sm rounded-2xl border border-gray-100 border-dashed">
                          <p className="text-gray-500 font-medium">No requests sent yet.</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="px-4 md:px-8 lg:px-12 py-8 max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">My Profile</h2>
            
            {isEditingProfile ? (
              <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 p-6 md:p-8 mb-6">
                <h3 className="text-xl font-bold mb-6">Edit Profile Details</h3>
                <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); setUserProfile(editForm); setIsEditingProfile(false); }}>
                  
                  <div className="flex flex-col items-center mb-8">
                    <div className="relative w-28 h-28 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 text-3xl font-bold overflow-hidden border-4 border-white shadow-md">
                      {editForm.profileImage ? (
                        <img src={editForm.profileImage} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        editForm.name.split(' ').map(n => n[0]).join('')
                      )}
                      <label className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer opacity-0 hover:opacity-100 transition-opacity">
                        <Camera className="w-8 h-8 text-white" />
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                      </label>
                    </div>
                    <span className="text-sm text-gray-500 mt-3">Tap photo to change</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input type="text" value={editForm.name} onChange={(e) => setEditForm({...editForm, name: e.target.value})} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input type="email" value={editForm.email} onChange={(e) => setEditForm({...editForm, email: e.target.value})} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                      <input type="tel" value={editForm.phone} onChange={(e) => setEditForm({...editForm, phone: e.target.value})} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                      <input type="number" value={editForm.age} onChange={(e) => setEditForm({...editForm, age: e.target.value})} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                      <select value={editForm.gender} onChange={(e) => setEditForm({...editForm, gender: e.target.value})} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500">
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                        <option value="Prefer not to say">Prefer not to say</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Dietary Preferences</label>
                      <input type="text" value={editForm.dietary} onChange={(e) => setEditForm({...editForm, dietary: e.target.value})} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" placeholder="e.g., Vegetarian, Vegan, None" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact (Name & Number)</label>
                      <input type="text" value={editForm.emergencyContact} onChange={(e) => setEditForm({...editForm, emergencyContact: e.target.value})} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" required />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Bio / About Me (Visible to Group Members)</label>
                      <textarea rows={3} value={editForm.bio} onChange={(e) => setEditForm({...editForm, bio: e.target.value})} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" placeholder="Tell group members about yourself..."></textarea>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 pt-4 border-t border-gray-100">
                    <button type="button" onClick={() => { setEditForm(userProfile); setIsEditingProfile(false); }} className="flex-1 py-3 rounded-xl font-medium text-gray-700 bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 hover:bg-gray-200 transition-colors">
                      Cancel
                    </button>
                    <button type="submit" className="flex-1 py-3 rounded-xl font-bold text-white bg-rose-600 hover:bg-rose-700 transition-colors">
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            ) : activeProfileSection === 'main' ? (
              <>
                <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 p-6 md:p-8 mb-6 flex flex-col md:flex-row items-start gap-6">
                  <div className="flex items-center gap-4 md:gap-6 w-full md:w-auto">
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 text-2xl md:text-3xl font-bold flex-shrink-0 overflow-hidden">
                      {userProfile.profileImage ? (
                        <img src={userProfile.profileImage} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        userProfile.name.split(' ').map(n => n[0]).join('')
                      )}
                    </div>
                    <div className="flex-1 md:hidden">
                      <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        {userProfile.name}
                        {userProfile.idVerified && <ShieldCheck className="w-5 h-5 text-emerald-500" title="ID Verified" />}
                      </h3>
                      <p className="text-gray-500 text-sm mt-1 truncate">{userProfile.email}</p>
                      <p className="text-gray-500 text-sm">{userProfile.phone}</p>
                    </div>
                  </div>
                  <div className="text-left flex-1 w-full">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                      <div className="hidden md:block">
                        <h3 className="text-2xl font-bold text-gray-900 flex items-center justify-start gap-2">
                          {userProfile.name}
                          {userProfile.idVerified && <ShieldCheck className="w-6 h-6 text-emerald-500" title="ID Verified" />}
                        </h3>
                        <p className="text-gray-500 mt-1">{userProfile.email} • {userProfile.phone}</p>
                      </div>
                      <button onClick={() => { setEditForm(userProfile); setIsEditingProfile(true); }} className="w-full md:w-auto bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 text-gray-700 px-5 py-2.5 rounded-xl font-medium hover:bg-gray-200 transition-colors flex-shrink-0">
                        Edit Profile
                      </button>
                    </div>
                    
                    <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 p-3 rounded-lg">
                        <span className="block text-gray-500 mb-1">Age</span>
                        <span className="font-medium text-gray-900">{userProfile.age}</span>
                      </div>
                      <div className="bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 p-3 rounded-lg">
                        <span className="block text-gray-500 mb-1">Gender</span>
                        <span className="font-medium text-gray-900">{userProfile.gender}</span>
                      </div>
                      <div className="bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 p-3 rounded-lg">
                        <span className="block text-gray-500 mb-1">Dietary</span>
                        <span className="font-medium text-gray-900">{userProfile.dietary}</span>
                      </div>
                      <div className="bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 p-3 rounded-lg">
                        <span className="block text-gray-500 mb-1">Emergency Contact</span>
                        <span className="font-medium text-gray-900">{userProfile.emergencyContact}</span>
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <h4 className="font-bold text-gray-900 mb-2">About Me</h4>
                      <p className="text-gray-700 leading-relaxed">{userProfile.bio}</p>
                    </div>
                  </div>
                </div>

                {userProfile.idVerified && (
                  <div className="bg-emerald-50 rounded-2xl border border-emerald-100 p-5 md:p-6 mb-6 flex items-start gap-4">
                    <div className="p-2 bg-emerald-100 rounded-full text-emerald-600 flex-shrink-0">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-emerald-900 text-lg">Verified for Group Trips</h4>
                      <p className="text-sm text-emerald-700 mt-1 leading-relaxed">Your Government ID and Emergency Contact have been verified. You are ready to join group trips and connect with other travelers!</p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div onClick={() => setActiveProfileSection('bookings')} className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 p-6 cursor-pointer hover:shadow-md transition-shadow flex items-center gap-4">
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                      <Map className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">My Bookings</h4>
                      <p className="text-sm text-gray-500">View past and upcoming trips</p>
                    </div>
                  </div>
                  <div onClick={() => setActiveProfileSection('saved')} className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 p-6 cursor-pointer hover:shadow-md transition-shadow flex items-center gap-4">
                    <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
                      <Heart className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Saved Trips</h4>
                      <p className="text-sm text-gray-500">Trips you've wishlisted</p>
                    </div>
                  </div>
                  <div onClick={() => setActiveProfileSection('settings')} className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 p-6 cursor-pointer hover:shadow-md transition-shadow flex items-center gap-4">
                    <div className="p-3 bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 text-gray-600 rounded-xl">
                      <Settings className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Settings</h4>
                      <p className="text-sm text-gray-500">Preferences and account settings</p>
                    </div>
                  </div>
                  <div 
                    onClick={() => {
                      setIsLoggedIn(false);
                      setUserRole(null);
                      setShowLogin(true);
                      setActiveProfileSection('main');
                      setActiveTab('home');
                    }} 
                    className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 p-6 cursor-pointer hover:shadow-md transition-shadow flex items-center gap-4"
                  >
                    <div className="p-3 bg-red-50 text-red-600 rounded-xl">
                      <LogOut className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Log Out</h4>
                      <p className="text-sm text-gray-500">Sign out of your account</p>
                    </div>
                  </div>
                </div>
              </>
            ) : activeProfileSection === 'bookings' ? (
              <div className="max-w-4xl mx-auto">
                <button onClick={() => setActiveProfileSection('main')} className="text-gray-500 hover:text-gray-900 mb-6 flex items-center gap-2 font-medium">
                  &larr; Back to Profile
                </button>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">My Bookings</h2>
                <div className="space-y-4">
                  {travellerBookingsList.map((booking) => (
                    <div key={booking.id} className={`bg-white/60 backdrop-blur-lg border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 p-6 flex flex-col md:flex-row gap-6 ${booking.status === 'Completed' ? 'opacity-75' : ''}`}>
                      <div className="w-full md:w-48 h-32 bg-gray-200 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={getImageUrl(booking.img)} alt={booking.destination} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="text-xl font-bold text-gray-900">{booking.destination}</h3>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${booking.status === 'Upcoming' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>{booking.status}</span>
                          </div>
                          <p className="text-gray-600 mb-4">{booking.date} • {booking.people} Traveler{booking.people > 1 ? 's' : ''}</p>
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                          <div className="font-bold text-lg">₹{booking.price}</div>
                          <div className="flex items-center gap-4">
                            {booking.status === 'Completed' ? (
                              <>
                                <button 
                                  className="text-gray-600 font-medium hover:text-gray-900 flex items-center gap-1" 
                                  onClick={() => setShowRatingModal({ id: booking.id, title: booking.destination, agency: booking.agency })}
                                >
                                  <Star className="w-4 h-4" /> Rate Trip
                                </button>
                                <button className="text-rose-600 font-medium hover:text-rose-700" onClick={() => { setActiveProfileSection('main'); setActiveTab('home'); }}>Book Again</button>
                              </>
                            ) : (
                              <button className="text-rose-600 font-medium hover:text-rose-700" onClick={() => { setActiveProfileSection('main'); setActiveTab('home'); }}>View Itinerary</button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : activeProfileSection === 'saved' ? (
              <div className="max-w-4xl mx-auto">
                <button onClick={() => setActiveProfileSection('main')} className="text-gray-500 hover:text-gray-900 mb-6 flex items-center gap-2 font-medium">
                  &larr; Back to Profile
                </button>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">Saved Trips</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredTrips.slice(0, 2).map((trip) => (
                    <div key={trip.id} className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 overflow-hidden hover:shadow-md transition-shadow cursor-pointer" onClick={() => { setActiveProfileSection('main'); setActiveTab('home'); handleTripClick(trip); }}>
                      <div className="h-48 bg-gray-200 relative">
                        <img src={getImageUrl(trip.img)} alt={trip.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        <button className="absolute top-3 right-3 p-2 bg-white/90 rounded-full text-rose-500 hover:bg-white/90 backdrop-blur-md transition-colors">
                          <Heart className="w-5 h-5 fill-current" />
                        </button>
                      </div>
                      <div className="p-5">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold text-xl text-gray-900">{trip.title}</h3>
                          <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded text-sm font-bold text-yellow-700">
                            <Star className="w-3 h-3 fill-current" /> {trip.rating}
                          </div>
                        </div>
                        <div className="text-gray-500 text-sm mb-4">{trip.type}</div>
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                          <div className="font-bold text-lg">{trip.price}</div>
                          <button className="text-rose-600 font-medium hover:text-rose-700">View Details</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : activeProfileSection === 'settings' ? (
              <div className="max-w-3xl mx-auto">
                <button onClick={() => setActiveProfileSection('main')} className="text-gray-500 hover:text-gray-900 mb-6 flex items-center gap-2 font-medium">
                  &larr; Back to Profile
                </button>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">Settings</h2>
                
                <div className="space-y-6">
                  <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 overflow-hidden">
                    <div className="p-6 border-b border-gray-100">
                      <h3 className="font-bold text-lg text-gray-900 mb-1">Account Preferences</h3>
                      <p className="text-sm text-gray-500">Manage your email and notification settings.</p>
                    </div>
                    <div className="p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-gray-900">Email Notifications</div>
                          <div className="text-sm text-gray-500">Receive trip updates and offers</div>
                        </div>
                        <div 
                          className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${emailNotifications ? 'bg-rose-500' : 'bg-gray-200'}`}
                          onClick={() => setEmailNotifications(!emailNotifications)}
                        >
                          <div className={`absolute top-1 w-4 h-4 bg-white/60 backdrop-blur-lg border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-full shadow-sm transition-all ${emailNotifications ? 'right-1' : 'left-1'}`}></div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-gray-900">SMS Alerts</div>
                          <div className="text-sm text-gray-500">Get important updates via SMS</div>
                        </div>
                        <div 
                          className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${smsAlerts ? 'bg-rose-500' : 'bg-gray-200'}`}
                          onClick={() => setSmsAlerts(!smsAlerts)}
                        >
                          <div className={`absolute top-1 w-4 h-4 bg-white/60 backdrop-blur-lg border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-full shadow-sm transition-all ${smsAlerts ? 'right-1' : 'left-1'}`}></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                      <div>
                        <h3 className="font-bold text-lg text-gray-900 mb-1">Payment Methods</h3>
                        <p className="text-sm text-gray-500">Manage your saved cards and UPI IDs.</p>
                      </div>
                      <button 
                        onClick={() => {
                          setEditingPaymentMethod(null);
                          setPaymentForm({ type: 'UPI / Payment App', paymentApp: 'Google Pay', upiId: '', cardHolder: '', cardNumber: '', expiry: '', cvv: '', netBankingBank: 'HDFC Bank', bankName: '', accountName: '', accountNumber: '', ifsc: '', isDefault: false, details: '' });
                          setShowTravellerPaymentModal(true);
                        }}
                        className="px-4 py-2 bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 text-gray-700 rounded-lg font-bold text-sm hover:bg-gray-200 transition-colors flex items-center gap-2"
                      >
                        <Plus className="w-4 h-4" /> Add New
                      </button>
                    </div>
                    <div className="p-6 space-y-4">
                      {travellerPaymentMethods.map((method) => (
                        <div key={method.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:border-rose-200 transition-colors group">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300/40 backdrop-blur-sm border border-white/40 shadow-sm rounded-lg flex items-center justify-center text-gray-600">
                              {method.type.includes('Card') ? <CreditCard className="w-5 h-5 text-rose-600" /> : method.type.includes('UPI') || method.paymentApp ? <Smartphone className="w-5 h-5 text-emerald-600" /> : <Landmark className="w-5 h-5 text-indigo-600" />}
                            </div>
                            <div>
                              <div className="font-bold text-gray-900 flex items-center gap-2">
                                {method.type}
                                {method.isDefault && <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">Default</span>}
                              </div>
                              <div className="text-sm text-gray-500 font-mono">{method.details}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                              onClick={() => {
                                setEditingPaymentMethod(method);
                                setPaymentForm(method);
                                setShowTravellerPaymentModal(true);
                              }}
                              className="p-2 text-gray-500 hover:text-gray-900 transition-colors"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => {
                                if(window.confirm("Remove this payment method?")) {
                                  setTravellerPaymentMethods(travellerPaymentMethods.filter(m => m.id !== method.id));
                                }
                              }}
                              className="p-2 text-rose-500 hover:text-rose-700 transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-2xl hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 overflow-hidden">
                    <div className="p-6 border-b border-gray-100">
                      <h3 className="font-bold text-lg text-gray-900 mb-1">Privacy & Security</h3>
                      <p className="text-sm text-gray-500">Manage your data and security preferences.</p>
                    </div>
                    <div className="p-6 space-y-4">
                      <button onClick={() => setShowPasswordModal(true)} className="w-full text-left font-medium text-gray-900 py-2 hover:text-rose-600 transition-colors">Change Password</button>
                      <button onClick={() => setShow2FAModal(true)} className="w-full text-left font-medium text-gray-900 py-2 hover:text-rose-600 transition-colors">Two-Factor Authentication</button>
                      <button onClick={() => setShowDeleteModal(true)} className="w-full text-left font-medium text-red-600 py-2 hover:text-red-700 transition-colors">Delete Account</button>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="px-4 md:px-8 lg:px-12 py-8 max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">Notifications</h2>
            
            <div className="space-y-4">
              {[
                { title: 'Booking Confirmed!', desc: 'Your trip to Goa is confirmed for Oct 20.', time: '2 hours ago', unread: true },
                { title: 'New Quote Received', desc: 'TravelPro Agency sent a quote for your Bali request.', time: '5 hours ago', unread: true },
                { title: 'Group Trip Update', dest: 'Varanasi Devotee group has 2 new members.', time: '1 day ago', unread: false },
                { title: 'Price Drop Alert', desc: 'Flights to Jaipur are cheaper today.', time: '2 days ago', unread: false },
              ].map((notif, i) => (
                <div key={i} className={`bg-white/60 backdrop-blur-lg border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl shadow-sm border p-5 flex gap-4 ${notif.unread ? 'border-rose-200 bg-rose-50/30' : 'border-gray-100'}`}>
                  <div className={`w-2 h-2 mt-2 rounded-full flex-shrink-0 ${notif.unread ? 'bg-rose-500' : 'bg-transparent'}`}></div>
                  <div>
                    <h4 className="font-bold text-gray-900">{notif.title}</h4>
                    <p className="text-gray-600 text-sm mt-1">{notif.desc || notif.dest}</p>
                    <p className="text-xs text-gray-400 mt-2">{notif.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
          </>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white/80 backdrop-blur-xl border-t border-white/50 flex justify-around items-center pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 z-50 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
        <button onClick={() => { navigateToTab('home'); setActiveProfileSection('main'); }} className={`flex flex-col items-center p-2 ${activeTab === 'home' ? 'text-rose-600' : 'text-gray-400 hover:text-gray-600'}`}>
          <Home className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button onClick={() => { navigateToTab('explore'); setActiveProfileSection('main'); }} className={`flex flex-col items-center p-2 ${activeTab === 'explore' ? 'text-rose-600' : 'text-gray-400 hover:text-gray-600'}`}>
          <Compass className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">Explore</span>
        </button>
        <button onClick={() => { navigateToTab('groups'); setActiveProfileSection('main'); }} className={`flex flex-col items-center p-2 ${activeTab === 'groups' ? 'text-rose-600' : 'text-gray-400 hover:text-gray-600'}`}>
          <Users className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">Groups</span>
        </button>
        <button onClick={() => { navigateToTab('requests'); setActiveProfileSection('main'); }} className={`flex flex-col items-center p-2 ${activeTab === 'requests' ? 'text-rose-600' : 'text-gray-400 hover:text-gray-600'}`}>
          <MessageSquare className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">Requests</span>
        </button>
        <button onClick={() => { navigateToTab('profile'); setActiveProfileSection('main'); }} className={`flex flex-col items-center p-2 ${activeTab === 'profile' ? 'text-rose-600' : 'text-gray-400 hover:text-gray-600'}`}>
          <User className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </nav>
      </>
    )}
      {/* Payment Modals */}
      <AnimatePresence>
        {showAgencyPaymentModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 overflow-y-auto py-10"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white/80 backdrop-blur-xl border border-white/50 shadow-2xl rounded-3xl p-6 md:p-8 w-full max-w-lg my-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-gray-900">{editingPaymentMethod ? 'Edit Payout Method' : 'Add Payout Method'}</h3>
                <button onClick={() => setShowAgencyPaymentModal(false)} className="p-2 hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-full transition-colors">
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              <div className="space-y-5 max-h-[75vh] overflow-y-auto pr-1">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Payout Method Type</label>
                  <select 
                    value={paymentForm.type}
                    onChange={(e) => setPaymentForm({...paymentForm, type: e.target.value})}
                    className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all text-gray-900 font-medium"
                  >
                    <option value="Bank Account">Bank Account / Wire Transfer</option>
                    <option value="UPI / Payment App">UPI / Payment App (Google Pay, PhonePe, Paytm, BHIM)</option>
                  </select>
                </div>

                {/* BANK ACCOUNT */}
                {paymentForm.type === 'Bank Account' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Bank Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. HDFC Bank"
                        value={paymentForm.bankName || ''}
                        onChange={(e) => setPaymentForm({...paymentForm, bankName: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Account Holder Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Agency Name"
                        value={paymentForm.accountName || ''}
                        onChange={(e) => setPaymentForm({...paymentForm, accountName: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Account Number</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 12345678901234"
                        value={paymentForm.accountNumber || ''}
                        onChange={(e) => setPaymentForm({...paymentForm, accountNumber: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">IFSC Code</label>
                      <input 
                        type="text" 
                        placeholder="e.g. HDFC0001234"
                        value={paymentForm.ifsc || ''}
                        onChange={(e) => setPaymentForm({...paymentForm, ifsc: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all font-mono uppercase"
                      />
                    </div>
                  </div>
                )}

                {/* UPI / PAYMENT APP */}
                {(paymentForm.type === 'UPI / Payment App' || paymentForm.type === 'UPI') && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Select Payment App</label>
                      <div className="grid grid-cols-3 gap-2.5">
                        {[
                          { name: 'Google Pay', icon: '🔵', bg: 'bg-blue-50 border-blue-200 text-blue-700' },
                          { name: 'PhonePe', icon: '🟣', bg: 'bg-purple-50 border-purple-200 text-purple-700' },
                          { name: 'Paytm', icon: '🔷', bg: 'bg-sky-50 border-sky-200 text-sky-700' },
                          { name: 'BHIM UPI', icon: '🟠', bg: 'bg-orange-50 border-orange-200 text-orange-700' },
                          { name: 'Amazon Pay', icon: '🟡', bg: 'bg-amber-50 border-amber-200 text-amber-800' },
                          { name: 'Other UPI', icon: '⚡', bg: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
                        ].map((app) => (
                          <button
                            key={app.name}
                            type="button"
                            onClick={() => setPaymentForm({ ...paymentForm, paymentApp: app.name })}
                            className={`p-3 rounded-2xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                              (paymentForm.paymentApp || 'Google Pay') === app.name 
                                ? `ring-2 ring-rose-500 shadow-md ${app.bg}` 
                                : 'bg-white/40 border-gray-200 text-gray-700 hover:bg-white/80'
                            }`}
                          >
                            <span className="text-base">{app.icon}</span>
                            <span className="truncate w-full text-center">{app.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">
                        {(paymentForm.paymentApp || 'Google Pay')} VPA / UPI ID or Mobile
                      </label>
                      <div className="relative flex items-center">
                        <Smartphone className="w-5 h-5 absolute left-3.5 text-gray-400" />
                        <input 
                          type="text" 
                          placeholder="e.g. agency@okaxis or 9876543210"
                          value={paymentForm.upiId || ''}
                          onChange={(e) => setPaymentForm({...paymentForm, upiId: e.target.value})}
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 pt-2">
                  <input 
                    type="checkbox" 
                    id="isDefaultAgency"
                    checked={paymentForm.isDefault}
                    onChange={(e) => setPaymentForm({...paymentForm, isDefault: e.target.checked})}
                    className="w-5 h-5 rounded text-rose-600 focus:ring-rose-500 cursor-pointer"
                  />
                  <label htmlFor="isDefaultAgency" className="text-sm font-medium text-gray-700 cursor-pointer">Set as default payout method</label>
                </div>

                <button 
                  onClick={() => {
                    let detailsStr = '';
                    if (paymentForm.type === 'Bank Account') {
                      const last4 = paymentForm.accountNumber ? paymentForm.accountNumber.slice(-4) : '1234';
                      detailsStr = `${paymentForm.bankName || 'Bank'} **** ${last4}`;
                    } else {
                      const app = paymentForm.paymentApp || 'Google Pay';
                      const id = paymentForm.upiId || 'agency@upi';
                      detailsStr = `${app} (${id})`;
                    }

                    const updatedForm = { ...paymentForm, details: detailsStr };

                    if (editingPaymentMethod) {
                      setAgencyPaymentMethods(agencyPaymentMethods.map(m => m.id === editingPaymentMethod.id ? { ...updatedForm, id: m.id } : m));
                    } else {
                      setAgencyPaymentMethods([...agencyPaymentMethods, { ...updatedForm, id: Date.now() }]);
                    }
                    setShowAgencyPaymentModal(false);
                  }}
                  className="w-full bg-rose-600/90 backdrop-blur-md border border-rose-500/50 shadow-lg text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 hover:bg-rose-600 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1 shadow-lg shadow-rose-200 mt-4 cursor-pointer"
                >
                  Save Method
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTravellerPaymentModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 overflow-y-auto py-10"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white/80 backdrop-blur-xl border border-white/50 shadow-2xl rounded-3xl p-6 md:p-8 w-full max-w-lg my-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-gray-900">{editingPaymentMethod ? 'Edit Payment Method' : 'Add Payment Method'}</h3>
                <button onClick={() => setShowTravellerPaymentModal(false)} className="p-2 hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-full transition-colors">
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              <div className="space-y-5 max-h-[75vh] overflow-y-auto pr-1">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Payment Method Type</label>
                  <select 
                    value={paymentForm.type}
                    onChange={(e) => setPaymentForm({...paymentForm, type: e.target.value})}
                    className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all text-gray-900 font-medium"
                  >
                    <option value="UPI / Payment App">UPI / Payment App (Google Pay, PhonePe, Paytm, BHIM)</option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="Debit Card">Debit Card</option>
                    <option value="Net Banking">Net Banking</option>
                    <option value="Bank Account">Bank Account / Wire Transfer</option>
                  </select>
                </div>

                {/* UPI / PAYMENT APPS */}
                {(paymentForm.type === 'UPI / Payment App' || paymentForm.type === 'UPI') && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Select Payment App</label>
                      <div className="grid grid-cols-3 gap-2.5">
                        {[
                          { name: 'Google Pay', icon: '🔵', bg: 'bg-blue-50 border-blue-200 text-blue-700' },
                          { name: 'PhonePe', icon: '🟣', bg: 'bg-purple-50 border-purple-200 text-purple-700' },
                          { name: 'Paytm', icon: '🔷', bg: 'bg-sky-50 border-sky-200 text-sky-700' },
                          { name: 'BHIM UPI', icon: '🟠', bg: 'bg-orange-50 border-orange-200 text-orange-700' },
                          { name: 'Amazon Pay', icon: '🟡', bg: 'bg-amber-50 border-amber-200 text-amber-800' },
                          { name: 'Other UPI', icon: '⚡', bg: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
                        ].map((app) => (
                          <button
                            key={app.name}
                            type="button"
                            onClick={() => setPaymentForm({ ...paymentForm, paymentApp: app.name })}
                            className={`p-3 rounded-2xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                              (paymentForm.paymentApp || 'Google Pay') === app.name 
                                ? `ring-2 ring-rose-500 shadow-md ${app.bg}` 
                                : 'bg-white/40 border-gray-200 text-gray-700 hover:bg-white/80'
                            }`}
                          >
                            <span className="text-base">{app.icon}</span>
                            <span className="truncate w-full text-center">{app.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">
                        {(paymentForm.paymentApp || 'Google Pay')} VPA / UPI ID or Mobile Number
                      </label>
                      <div className="relative flex items-center">
                        <Smartphone className="w-5 h-5 absolute left-3.5 text-gray-400" />
                        <input 
                          type="text" 
                          placeholder={
                            paymentForm.paymentApp === 'Google Pay' ? 'e.g. shashwat@okaxis or 9876543210' :
                            paymentForm.paymentApp === 'PhonePe' ? 'e.g. 9876543210@ybl' :
                            paymentForm.paymentApp === 'Paytm' ? 'e.g. 9876543210@paytm' :
                            'e.g. username@upi or mobile'
                          }
                          value={paymentForm.upiId || ''}
                          onChange={(e) => setPaymentForm({...paymentForm, upiId: e.target.value})}
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Account Holder Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Shashwat Kumar"
                        value={paymentForm.accountName || ''}
                        onChange={(e) => setPaymentForm({...paymentForm, accountName: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all"
                      />
                    </div>
                  </div>
                )}

                {/* CREDIT CARD & DEBIT CARD */}
                {(paymentForm.type === 'Credit Card' || paymentForm.type === 'Debit Card') && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Cardholder Name</label>
                      <input 
                        type="text" 
                        placeholder="Name on card"
                        value={paymentForm.cardHolder || ''}
                        onChange={(e) => setPaymentForm({...paymentForm, cardHolder: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Card Number</label>
                      <div className="relative flex items-center">
                        <CreditCard className="w-5 h-5 absolute left-3.5 text-gray-400" />
                        <input 
                          type="text" 
                          maxLength={19}
                          placeholder="e.g. 4532 8901 2345 6789"
                          value={paymentForm.cardNumber || ''}
                          onChange={(e) => setPaymentForm({...paymentForm, cardNumber: e.target.value})}
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Expiry Date</label>
                        <input 
                          type="text" 
                          maxLength={5}
                          placeholder="MM / YY"
                          value={paymentForm.expiry || ''}
                          onChange={(e) => setPaymentForm({...paymentForm, expiry: e.target.value})}
                          className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">CVV / CVC</label>
                        <input 
                          type="password" 
                          maxLength={4}
                          placeholder="***"
                          value={paymentForm.cvv || ''}
                          onChange={(e) => setPaymentForm({...paymentForm, cvv: e.target.value})}
                          className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* NET BANKING */}
                {paymentForm.type === 'Net Banking' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Select Bank</label>
                      <select 
                        value={paymentForm.netBankingBank || 'HDFC Bank'}
                        onChange={(e) => setPaymentForm({...paymentForm, netBankingBank: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all text-gray-900 font-medium"
                      >
                        <option value="HDFC Bank">HDFC Bank</option>
                        <option value="State Bank of India (SBI)">State Bank of India (SBI)</option>
                        <option value="ICICI Bank">ICICI Bank</option>
                        <option value="Axis Bank">Axis Bank</option>
                        <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                        <option value="Punjab National Bank">Punjab National Bank</option>
                        <option value="Bank of Baroda">Bank of Baroda</option>
                        <option value="Other Bank">Other Bank</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">User / Customer ID (Optional)</label>
                      <input 
                        type="text" 
                        placeholder="Customer ID or Account Name"
                        value={paymentForm.accountName || ''}
                        onChange={(e) => setPaymentForm({...paymentForm, accountName: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all"
                      />
                    </div>
                  </div>
                )}

                {/* BANK ACCOUNT */}
                {paymentForm.type === 'Bank Account' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Bank Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. HDFC Bank"
                        value={paymentForm.bankName || ''}
                        onChange={(e) => setPaymentForm({...paymentForm, bankName: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Account Holder Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Shashwat Kumar"
                        value={paymentForm.accountName || ''}
                        onChange={(e) => setPaymentForm({...paymentForm, accountName: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Account Number</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 12345678901234"
                        value={paymentForm.accountNumber || ''}
                        onChange={(e) => setPaymentForm({...paymentForm, accountNumber: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">IFSC Code</label>
                      <input 
                        type="text" 
                        placeholder="e.g. HDFC0001234"
                        value={paymentForm.ifsc || ''}
                        onChange={(e) => setPaymentForm({...paymentForm, ifsc: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all font-mono uppercase"
                      />
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 pt-2">
                  <input 
                    type="checkbox" 
                    id="isDefaultTraveller"
                    checked={paymentForm.isDefault}
                    onChange={(e) => setPaymentForm({...paymentForm, isDefault: e.target.checked})}
                    className="w-5 h-5 rounded text-rose-600 focus:ring-rose-500 cursor-pointer"
                  />
                  <label htmlFor="isDefaultTraveller" className="text-sm font-medium text-gray-700 cursor-pointer">Set as default payment method</label>
                </div>

                <button 
                  onClick={() => {
                    let detailsStr = '';
                    if (paymentForm.type === 'UPI / Payment App' || paymentForm.type === 'UPI') {
                      const app = paymentForm.paymentApp || 'Google Pay';
                      const id = paymentForm.upiId || 'Linked';
                      detailsStr = `${app} (${id})`;
                    } else if (paymentForm.type.includes('Card')) {
                      const last4 = paymentForm.cardNumber ? paymentForm.cardNumber.replace(/\s+/g, '').slice(-4) : '4242';
                      const holder = paymentForm.cardHolder ? `${paymentForm.cardHolder} · ` : '';
                      detailsStr = `${holder}**** ${last4}`;
                    } else if (paymentForm.type === 'Net Banking') {
                      detailsStr = `${paymentForm.netBankingBank || 'Bank'} Net Banking`;
                    } else {
                      const last4 = paymentForm.accountNumber ? paymentForm.accountNumber.slice(-4) : '1234';
                      detailsStr = `${paymentForm.bankName || 'Bank'} **** ${last4}`;
                    }

                    const finalPaymentForm = {
                      ...paymentForm,
                      details: detailsStr
                    };

                    if (editingPaymentMethod) {
                      setTravellerPaymentMethods(travellerPaymentMethods.map(m => m.id === editingPaymentMethod.id ? { ...finalPaymentForm, id: m.id } : m));
                    } else {
                      setTravellerPaymentMethods([...travellerPaymentMethods, { ...finalPaymentForm, id: Date.now() }]);
                    }
                    setShowTravellerPaymentModal(false);
                  }}
                  className="w-full bg-rose-600/90 backdrop-blur-md border border-rose-500/50 shadow-lg text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 hover:bg-rose-600 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1 shadow-lg shadow-rose-200 mt-4 cursor-pointer"
                >
                  Save Method
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      <AnimatePresence>
        {showBookingModal && selectedTrip && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 overflow-y-auto py-12"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white/80 backdrop-blur-xl border border-white/50 shadow-xl rounded-3xl p-6 md:p-8 w-full max-w-lg my-auto max-h-[88vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-gray-900">Book {selectedTrip.destination}</h3>
                <button onClick={() => setShowBookingModal(false)} className="p-2 hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-full transition-colors">
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                  <input type="text" value={bookingForm.name} onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/40 backdrop-blur-md shadow-sm transition-all" placeholder="Your Name" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
                  <input type="email" value={bookingForm.email} onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/40 backdrop-blur-md shadow-sm transition-all" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Phone</label>
                  <input type="tel" value={bookingForm.phone} onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/40 backdrop-blur-md shadow-sm transition-all" placeholder="+91 98765 43210" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Travelers</label>
                    <input type="number" min="1" value={bookingForm.travelers} onChange={(e) => setBookingForm({...bookingForm, travelers: parseInt(e.target.value) || 1})} className="w-full px-4 py-3 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/40 backdrop-blur-md shadow-sm transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Travel Date</label>
                    <input 
                      type="date" 
                      min={todayStr}
                      max={maxFutureDateStr}
                      value={bookingForm.date} 
                      onChange={(e) => {
                        const valid = sanitizeDate(e.target.value, todayStr);
                        setBookingForm(prev => ({ ...prev, date: valid }));
                      }} 
                      className="w-full px-4 py-3 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/40 backdrop-blur-md shadow-sm transition-all" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Special Requests</label>
                  <textarea rows={2} value={bookingForm.requests} onChange={(e) => setBookingForm({...bookingForm, requests: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/50 backdrop-blur-sm resize-none" placeholder="Any dietary requirements or special needs?" />
                </div>

                {/* Payment Method Selector */}
                <PaymentMethodSelector
                  paymentType={checkoutPaymentType}
                  setPaymentType={setCheckoutPaymentType}
                  upiApp={checkoutUpiApp}
                  setUpiApp={setCheckoutUpiApp}
                  upiId={checkoutUpiId}
                  setUpiId={setCheckoutUpiId}
                  cardDetails={checkoutCard}
                  setCardDetails={setCheckoutCard}
                  selectedBank={checkoutBank}
                  setSelectedBank={setCheckoutBank}
                  selectedWallet={checkoutWallet}
                  setSelectedWallet={setCheckoutWallet}
                  savedMethods={travellerPaymentMethods}
                  savedMethodId={checkoutSavedMethodId}
                  setSavedMethodId={setCheckoutSavedMethodId}
                />

                <button onClick={() => {
                  const totalPrice = parseInt(selectedTrip.price.replace(/,/g, '').replace('₹', '')) * bookingForm.travelers;
                  let selectedPayMethodStr = 'UPI';
                  if (checkoutSavedMethodId !== 'new') {
                    const found = travellerPaymentMethods.find(m => m.id === checkoutSavedMethodId);
                    if (found) selectedPayMethodStr = found.details || found.type;
                  } else {
                    if (checkoutPaymentType === 'upi') selectedPayMethodStr = `UPI (${checkoutUpiApp} - ${checkoutUpiId || 'VPA'})`;
                    else if (checkoutPaymentType === 'card') selectedPayMethodStr = `Card ending in ${checkoutCard.number ? checkoutCard.number.slice(-4) : '4242'}`;
                    else if (checkoutPaymentType === 'netbanking') selectedPayMethodStr = `Net Banking (${checkoutBank})`;
                    else if (checkoutPaymentType === 'wallet') selectedPayMethodStr = checkoutWallet;
                  }

                  const newBooking = {
                    id: Date.now(),
                    destination: selectedTrip.title,
                    date: bookingForm.date || selectedTrip.startDate || 'Upcoming',
                    people: bookingForm.travelers,
                    price: totalPrice.toLocaleString(),
                    status: 'Upcoming',
                    img: selectedTrip.img,
                    agency: 'ExploreWorld Agency'
                  };
                  setTravellerBookingsList([newBooking, ...travellerBookingsList]);
                  alert(`Payment Successful & Booking Confirmed via ${selectedPayMethodStr}! Total Paid: ₹${totalPrice.toLocaleString()}`);
                  setShowBookingModal(false);
                  setActiveTab('profile');
                  setActiveProfileSection('bookings');
                }} className="w-full bg-rose-600/90 text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 mt-4 shadow-lg shadow-rose-200 cursor-pointer">
                  Confirm & Pay ₹{(parseInt(selectedTrip.price.replace(/,/g, '').replace('₹', '')) * bookingForm.travelers).toLocaleString()}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showJoinModal && selectedGroupTrip && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 overflow-y-auto py-12"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white/80 backdrop-blur-xl border border-white/50 shadow-xl rounded-3xl p-6 md:p-8 w-full max-w-lg my-auto max-h-[88vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-gray-900">Join {selectedGroupTrip.destination}</h3>
                <button onClick={() => setShowJoinModal(false)} className="p-2 hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-full transition-colors">
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>
              <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-2">
                {joinForm.travelers.map((traveler, index) => (
                  <div key={index} className="p-4 bg-white/50 backdrop-blur-sm rounded-2xl border border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="font-bold text-gray-900">Traveler {index + 1}</h4>
                      {joinForm.travelers.length > 1 && (
                        <button onClick={() => {
                          const newTravelers = [...joinForm.travelers];
                          newTravelers.splice(index, 1);
                          setJoinForm({ ...joinForm, travelers: newTravelers });
                        }} className="text-red-500 text-sm font-bold">Remove</button>
                      )}
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Participant Name</label>
                        <input type="text" value={traveler.name} onChange={(e) => {
                          const newTravelers = [...joinForm.travelers];
                          newTravelers[index].name = e.target.value;
                          setJoinForm({ ...joinForm, travelers: newTravelers });
                        }} className="w-full px-4 py-3 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/40 backdrop-blur-md shadow-sm transition-all" placeholder="Name" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1">Age</label>
                          <input type="number" min="18" value={traveler.age} onChange={(e) => {
                            const newTravelers = [...joinForm.travelers];
                            newTravelers[index].age = e.target.value;
                            setJoinForm({ ...joinForm, travelers: newTravelers });
                          }} className="w-full px-4 py-3 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/40 backdrop-blur-md shadow-sm transition-all" placeholder="Age" />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1">Gender</label>
                          <select value={traveler.gender} onChange={(e) => {
                            const newTravelers = [...joinForm.travelers];
                            newTravelers[index].gender = e.target.value;
                            setJoinForm({ ...joinForm, travelers: newTravelers });
                          }} className="w-full px-4 py-3 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/40 backdrop-blur-md shadow-sm transition-all">
                            <option value="">Select</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Photo / ID (Required for new members)</label>
                        {traveler.photo ? (
                          <div className="flex items-center gap-4 p-2 border border-white/40 rounded-xl bg-white/40 backdrop-blur-md shadow-sm">
                            <img src={traveler.photo} alt="Traveler" className="w-12 h-12 rounded-full object-cover" />
                            <div className="text-sm font-medium text-gray-700 flex-1 flex flex-col">
                              <span>Photo Fetched via Profile</span>
                              <button onClick={() => {
                                const newTravelers = [...joinForm.travelers];
                                newTravelers[index].photo = null;
                                setJoinForm({ ...joinForm, travelers: newTravelers });
                              }} className="text-xs text-rose-500 text-left hover:underline w-fit">Remove / Change</button>
                            </div>
                          </div>
                        ) : (
                          <div className="w-full px-4 py-3 rounded-xl border border-dashed border-gray-300/60 bg-white/40 backdrop-blur-md text-center text-sm text-gray-500 cursor-pointer hover:border-rose-500 transition-colors flex items-center justify-center gap-2 shadow-sm">
                            <Camera className="w-4 h-4" /> Click to upload photo
                          </div>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Medical Info / Details</label>
                        <textarea rows={2} value={traveler.extraDetails} onChange={(e) => {
                          const newTravelers = [...joinForm.travelers];
                          newTravelers[index].extraDetails = e.target.value;
                          setJoinForm({ ...joinForm, travelers: newTravelers });
                        }} className="w-full px-4 py-3 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/40 backdrop-blur-md shadow-sm transition-all resize-none text-sm" placeholder="Allergies, preferences?" />
                      </div>
                    </div>
                  </div>
                ))}
                
                <button onClick={() => {
                  setJoinForm({
                    ...joinForm, 
                    travelers: [...joinForm.travelers, { name: "", age: "", gender: "", photo: null, extraDetails: "" }]
                  });
                }} className="w-full py-3 rounded-xl border-2 border-dashed border-rose-200 text-rose-600 font-bold hover:bg-rose-50 transition-colors flex items-center justify-center gap-2 cursor-pointer">
                  + Add Another Person
                </button>
              </div>

              {/* Payment Selector inside Join Modal */}
              <div className="pt-4 border-t border-gray-100">
                <PaymentMethodSelector
                  paymentType={checkoutPaymentType}
                  setPaymentType={setCheckoutPaymentType}
                  upiApp={checkoutUpiApp}
                  setUpiApp={setCheckoutUpiApp}
                  upiId={checkoutUpiId}
                  setUpiId={setCheckoutUpiId}
                  cardDetails={checkoutCard}
                  setCardDetails={setCheckoutCard}
                  selectedBank={checkoutBank}
                  setSelectedBank={setCheckoutBank}
                  selectedWallet={checkoutWallet}
                  setSelectedWallet={setCheckoutWallet}
                  savedMethods={travellerPaymentMethods}
                  savedMethodId={checkoutSavedMethodId}
                  setSavedMethodId={setCheckoutSavedMethodId}
                />
              </div>
              
              <div className="pt-4 mt-2 border-t border-gray-100">
                <button onClick={() => {
                  let [filled, total] = selectedGroupTrip.size.split('/').map(Number);
                  let spotsToTake = joinForm.travelers.length;
                  if (filled + spotsToTake <= total) {
                    filled += spotsToTake;
                  } else {
                    filled = total;
                  }
                  
                  const newTravellersList = joinForm.travelers.map((t, i) => ({
                    id: Date.now() + i,
                    name: t.name || (i === 0 ? 'You' : `Guest ${i}`),
                    age: parseInt(t.age) || 25,
                    gender: t.gender || '-',
                    photo: t.photo || getImageUrl('travel')
                  }));

                  const updatedTrip = {
                    ...selectedGroupTrip,
                    size: `${filled}/${total}`,
                    isJoined: true,
                    coTravellers: [
                      ...selectedGroupTrip.coTravellers,
                      ...newTravellersList
                    ]
                  };
                  setSelectedGroupTrip(updatedTrip);
                  setGroupTrips(groupTrips.map(t => t.id === updatedTrip.id ? { ...t, size: updatedTrip.size, isJoined: true, coTravellers: updatedTrip.coTravellers } : t));

                  let selectedPayMethodStr = 'UPI';
                  if (checkoutSavedMethodId !== 'new') {
                    const found = travellerPaymentMethods.find(m => m.id === checkoutSavedMethodId);
                    if (found) selectedPayMethodStr = found.details || found.type;
                  } else {
                    if (checkoutPaymentType === 'upi') selectedPayMethodStr = `UPI (${checkoutUpiApp} - ${checkoutUpiId || 'VPA'})`;
                    else if (checkoutPaymentType === 'card') selectedPayMethodStr = `Card ending in ${checkoutCard.number ? checkoutCard.number.slice(-4) : '4242'}`;
                    else if (checkoutPaymentType === 'netbanking') selectedPayMethodStr = `Net Banking (${checkoutBank})`;
                    else if (checkoutPaymentType === 'wallet') selectedPayMethodStr = checkoutWallet;
                  }

                  const totalPrice = parseInt(selectedGroupTrip.price.replace(/,/g, '').replace('₹', '')) * spotsToTake;
                  const newBooking = {
                    id: Date.now(),
                    destination: selectedGroupTrip.title,
                    date: selectedGroupTrip.dates || selectedGroupTrip.startDate || 'Upcoming',
                    people: spotsToTake,
                    price: totalPrice.toLocaleString(),
                    status: 'Upcoming',
                    img: selectedGroupTrip.img,
                    agency: 'Group Trip'
                  };
                  setTravellerBookingsList([newBooking, ...travellerBookingsList]);
                  
                  alert(`Payment Successful & Joined Group Trip via ${selectedPayMethodStr}! Total Paid: ₹${totalPrice.toLocaleString()}`);
                  setShowJoinModal(false);
                  setActiveTab('profile');
                  setActiveProfileSection('bookings');
                }} className="w-full bg-rose-600/90 text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 shadow-lg shadow-rose-200 cursor-pointer">
                  Confirm & Pay ₹{(parseInt(selectedGroupTrip.price.replace(/,/g, '').replace('₹', '')) * joinForm.travelers.length).toLocaleString()}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showRatingModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 overflow-y-auto py-12"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-xl my-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-gray-900">Rate Your Trip</h3>
                <button onClick={() => setShowRatingModal(null)} className="p-2 hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-full transition-colors">
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>
              
              <div className="mb-6">
                <h4 className="text-lg font-bold text-gray-900 mb-1">{showRatingModal.title}</h4>
                <p className="text-sm text-gray-500 font-medium">with {showRatingModal.agency}</p>
              </div>

              <div className="space-y-8">
                {/* Agency Rating */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">Rate the Agency</label>
                  <div className="flex items-center gap-2 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button 
                        key={star}
                        onClick={() => setRatingForm({...ratingForm, agencyRating: star})}
                        className="focus:outline-none"
                      >
                        <Star className={`w-8 h-8 ${ratingForm.agencyRating >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                      </button>
                    ))}
                  </div>
                  <textarea 
                    placeholder="Write a review for the agency..."
                    rows={3}
                    value={ratingForm.agencyReview}
                    onChange={(e) => setRatingForm({...ratingForm, agencyReview: e.target.value})}
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 transition-colors bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 resize-none text-sm"
                  />
                </div>

                {/* Fellow Traveller Rating */}
                <div className="pt-6 border-t border-gray-100">
                  <label className="block text-sm font-bold text-gray-700 mb-3">Rate Fellow Travellers (Optional)</label>
                  <p className="text-xs text-gray-500 mb-4">How was your experience with others in your group?</p>
                  <div className="flex items-center gap-2 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button 
                        key={star}
                        onClick={() => setRatingForm({...ratingForm, fellowTravellerRating: star})}
                        className="focus:outline-none"
                      >
                        <Star className={`w-8 h-8 ${ratingForm.fellowTravellerRating >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                      </button>
                    ))}
                  </div>
                  <textarea 
                    placeholder="Write a review about your fellow travellers..."
                    rows={3}
                    value={ratingForm.fellowTravellerReview}
                    onChange={(e) => setRatingForm({...ratingForm, fellowTravellerReview: e.target.value})}
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 transition-colors bg-white/40 backdrop-blur-md border border-white/40 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 resize-none text-sm"
                  />
                </div>

                <button 
                  onClick={() => {
                    alert("Thank you for your rating!");
                    setShowRatingModal(null);
                    setRatingForm({ agencyRating: 0, agencyReview: '', fellowTravellerRating: 0, fellowTravellerReview: '' });
                  }}
                  className="w-full bg-rose-600/90 backdrop-blur-md border border-rose-500/50 shadow-lg text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 hover:bg-rose-600 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1 shadow-lg shadow-rose-200"
                >
                  Submit Ratings
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPasswordModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 w-full max-w-md rounded-[2rem] shadow-xl overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-xl font-black text-gray-900">Change Password</h3>
                <button onClick={() => setShowPasswordModal(false)} className="p-2 hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-full transition-colors">
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="text-gray-600 mb-6">
                  We'll send a password reset link to your registered email address.
                </div>
                <button 
                  onClick={() => {
                    setShowPasswordModal(false);
                    // Add some visual feedback here ideally, but for now we just close
                  }}
                  className="w-full bg-rose-600/90 backdrop-blur-md border border-rose-500/50 shadow-lg text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 hover:bg-rose-600 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1 shadow-lg shadow-rose-200"
                >
                  Send Reset Link
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {show2FAModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 w-full max-w-md rounded-[2rem] shadow-xl overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-xl font-black text-gray-900">Two-Factor Authentication</h3>
                <button onClick={() => setShow2FAModal(false)} className="p-2 hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-full transition-colors">
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-center mb-6 py-4">
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                </div>
                <p className="text-center text-gray-600 font-medium mb-6">
                  Enhance your account security by enabling Two-Factor Authentication.
                </p>
                <button 
                  onClick={() => setShow2FAModal(false)}
                  className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-colors shadow-lg"
                >
                  Setup 2FA
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showDeleteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 w-full max-w-md rounded-[2rem] shadow-xl overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-xl font-black text-red-600">Delete Account</h3>
                <button onClick={() => setShowDeleteModal(false)} className="p-2 hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-full transition-colors">
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="p-4 bg-red-50 text-red-800 rounded-xl mb-6 font-medium text-sm">
                  Warning: This action is permanent and cannot be undone. All your data, trips, and settings will be permanently erased.
                </div>
                <div className="space-y-3">
                  <button 
                    onClick={() => {
                      setShowDeleteModal(false);
                      setIsLoggedIn(false);
                      setUserRole(null);
                      setShowLogin(true);
                      setActiveProfileSection('main');
                      setActiveTab('home');
                    }}
                    className="w-full bg-red-600 text-white py-4 rounded-xl font-bold hover:bg-red-700 transition-colors shadow-lg shadow-red-200"
                  >
                    Yes, Delete My Account
                  </button>
                  <button 
                    onClick={() => setShowDeleteModal(false)}
                    className="w-full bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 text-gray-900 py-4 rounded-xl font-bold hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      {/* Create & Publish Trip Plan Modal for Agency */}
        {showCreateTripModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4 overflow-y-auto py-10"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[2.5rem] p-6 md:p-8 w-full max-w-4xl shadow-2xl my-auto overflow-hidden relative max-h-[90vh] flex flex-col"
            >
              <div className="flex justify-between items-center pb-5 border-b border-gray-100 shrink-0">
                <div>
                  <h3 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
                    <Compass className="w-7 h-7 text-rose-600" /> Create & Publish Booking Trip Plan
                  </h3>
                  <p className="text-xs text-gray-500 font-medium mt-1">Publish open packages with day-by-day itinerary place photos and money split breakdown for all travellers.</p>
                </div>
                <button
                  onClick={() => setShowCreateTripModal(false)}
                  className="p-2 bg-gray-100 text-gray-500 hover:text-gray-900 rounded-full transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto pr-2 py-6 space-y-8 flex-1">
                {/* Step 1: Basic Info */}
                <div className="bg-slate-50/80 p-6 rounded-3xl border border-slate-100 space-y-4">
                  <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                    <FileText className="w-4 h-4 text-rose-600" /> 1. Basic Package Details
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Trip Title</label>
                      <input
                        type="text"
                        placeholder="e.g. 5D/4N Royal Kerala Backwaters & Munnar Hills"
                        value={newTripPlanForm.title}
                        onChange={(e) => setNewTripPlanForm({...newTripPlanForm, title: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white font-medium text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Destination</label>
                      <input
                        type="text"
                        placeholder="e.g. Kerala, Goa, Kashmir, Himachal"
                        value={newTripPlanForm.destination}
                        onChange={(e) => setNewTripPlanForm({...newTripPlanForm, destination: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white font-medium text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Category / Vibe</label>
                      <select
                        value={newTripPlanForm.type}
                        onChange={(e) => setNewTripPlanForm({...newTripPlanForm, type: e.target.value})}
                        className="w-full px-3 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white font-medium text-sm"
                      >
                        <option value="Nature">Nature 🌴</option>
                        <option value="Beach">Beach 🏖️</option>
                        <option value="Mountains">Mountains 🏔️</option>
                        <option value="Spiritual">Spiritual 🛕</option>
                        <option value="Heritage">Heritage 🏰</option>
                        <option value="Adventure">Adventure 🛶</option>
                        <option value="Luxury">Luxury 💎</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Price per Person (₹)</label>
                      <input
                        type="number"
                        placeholder="22500"
                        value={newTripPlanForm.price}
                        onChange={(e) => setNewTripPlanForm({...newTripPlanForm, price: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white font-bold text-rose-600 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Total Group Seats</label>
                      <input
                        type="number"
                        placeholder="12"
                        value={newTripPlanForm.capacity}
                        onChange={(e) => setNewTripPlanForm({...newTripPlanForm, capacity: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white font-medium text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Travel Dates / Duration</label>
                      <input
                        type="text"
                        placeholder="Nov 20 - Nov 25, 2026"
                        value={newTripPlanForm.dates}
                        onChange={(e) => setNewTripPlanForm({...newTripPlanForm, dates: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white font-medium text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Cover Photo URL or Preset Selector</label>
                    <div className="flex gap-2 mb-2 overflow-x-auto pb-1 scrollbar-hide">
                      {[
                        { label: 'Kerala 🌴', url: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80' },
                        { label: 'Goa Beach 🏖️', url: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80' },
                        { label: 'Mountains 🏔️', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80' },
                        { label: 'Snow Resort ❄️', url: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=800&q=80' },
                        { label: 'Taj Mahal 🏰', url: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80' },
                        { label: 'Temple 🛕', url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&q=80' }
                      ].map((preset, pi) => (
                        <button
                          key={pi}
                          type="button"
                          onClick={() => setNewTripPlanForm({...newTripPlanForm, img: preset.url})}
                          className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-xs font-semibold hover:border-rose-500 shrink-0 cursor-pointer"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      placeholder="Image URL"
                      value={newTripPlanForm.img}
                      onChange={(e) => setNewTripPlanForm({...newTripPlanForm, img: e.target.value})}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white font-medium text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Package Overview Description</label>
                    <textarea
                      rows={2}
                      placeholder="Describe the highlights of this package..."
                      value={newTripPlanForm.overview}
                      onChange={(e) => setNewTripPlanForm({...newTripPlanForm, overview: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white font-medium text-sm resize-none"
                    />
                  </div>
                </div>

                {/* Step 2: Transparent Cost / Money Split Breakdown */}
                <div className="bg-emerald-50/60 p-6 rounded-3xl border border-emerald-100 space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-sm font-bold text-emerald-900 uppercase tracking-wider flex items-center gap-2">
                      <Coins className="w-4 h-4 text-emerald-600" /> 2. Transparent Money & Cost Split Breakdown (Per Person)
                    </h4>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                      Sum: ₹{(
                        (parseInt(newTripPlanForm.costBreakdown.stay) || 0) +
                        (parseInt(newTripPlanForm.costBreakdown.travel) || 0) +
                        (parseInt(newTripPlanForm.costBreakdown.food) || 0) +
                        (parseInt(newTripPlanForm.costBreakdown.activities) || 0) +
                        (parseInt(newTripPlanForm.costBreakdown.taxes) || 0)
                      ).toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-emerald-800 mb-1">🏨 Stay / Hotel (₹)</label>
                      <input
                        type="number"
                        value={newTripPlanForm.costBreakdown.stay}
                        onChange={(e) => setNewTripPlanForm({
                          ...newTripPlanForm,
                          costBreakdown: { ...newTripPlanForm.costBreakdown, stay: e.target.value }
                        })}
                        className="w-full px-3 py-2.5 rounded-xl border border-emerald-200 bg-white font-bold text-sm text-gray-800 outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-emerald-800 mb-1">🚌 Transport (₹)</label>
                      <input
                        type="number"
                        value={newTripPlanForm.costBreakdown.travel}
                        onChange={(e) => setNewTripPlanForm({
                          ...newTripPlanForm,
                          costBreakdown: { ...newTripPlanForm.costBreakdown, travel: e.target.value }
                        })}
                        className="w-full px-3 py-2.5 rounded-xl border border-emerald-200 bg-white font-bold text-sm text-gray-800 outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-emerald-800 mb-1">🍽️ Food & Meals (₹)</label>
                      <input
                        type="number"
                        value={newTripPlanForm.costBreakdown.food}
                        onChange={(e) => setNewTripPlanForm({
                          ...newTripPlanForm,
                          costBreakdown: { ...newTripPlanForm.costBreakdown, food: e.target.value }
                        })}
                        className="w-full px-3 py-2.5 rounded-xl border border-emerald-200 bg-white font-bold text-sm text-gray-800 outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-emerald-800 mb-1">🎡 Activities (₹)</label>
                      <input
                        type="number"
                        value={newTripPlanForm.costBreakdown.activities}
                        onChange={(e) => setNewTripPlanForm({
                          ...newTripPlanForm,
                          costBreakdown: { ...newTripPlanForm.costBreakdown, activities: e.target.value }
                        })}
                        className="w-full px-3 py-2.5 rounded-xl border border-emerald-200 bg-white font-bold text-sm text-gray-800 outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-emerald-800 mb-1">🛡️ Taxes & Fees (₹)</label>
                      <input
                        type="number"
                        value={newTripPlanForm.costBreakdown.taxes}
                        onChange={(e) => setNewTripPlanForm({
                          ...newTripPlanForm,
                          costBreakdown: { ...newTripPlanForm.costBreakdown, taxes: e.target.value }
                        })}
                        className="w-full px-3 py-2.5 rounded-xl border border-emerald-200 bg-white font-bold text-sm text-gray-800 outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Step 3: Day-by-Day Detailed Itinerary Builder with Place Photos */}
                <div className="bg-amber-50/50 p-6 rounded-3xl border border-amber-100 space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-sm font-bold text-amber-900 uppercase tracking-wider flex items-center gap-2">
                      <Camera className="w-4 h-4 text-amber-600" /> 3. Day-by-Day Itinerary Builder & Itinerary Place Photos
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        const nextDayNum = newTripPlanForm.itinerary.length + 1;
                        setNewTripPlanForm({
                          ...newTripPlanForm,
                          itinerary: [
                            ...newTripPlanForm.itinerary,
                            {
                              day: nextDayNum,
                              title: `Day ${nextDayNum} Exploration`,
                              desc: 'Detailed day schedule...',
                              placeName: 'Scenic Viewpoint',
                              photo: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
                              meals: ['Breakfast', 'Dinner'],
                              stay: 'Heritage Resort'
                            }
                          ]
                        });
                      }}
                      className="px-4 py-2 bg-amber-600 text-white rounded-xl text-xs font-bold hover:bg-amber-700 transition-colors cursor-pointer flex items-center gap-1 shadow-sm"
                    >
                      <Plus className="w-4 h-4" /> Add Day
                    </button>
                  </div>

                  <div className="space-y-4">
                    {newTripPlanForm.itinerary.map((dayItem, dIdx) => (
                      <div key={dIdx} className="bg-white p-5 rounded-2xl border border-amber-200/80 shadow-2xs space-y-3 relative">
                        <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                          <span className="text-xs font-extrabold text-amber-800 bg-amber-100 px-3 py-1 rounded-md uppercase">
                            Day {dayItem.day}
                          </span>
                          {newTripPlanForm.itinerary.length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                const updated = newTripPlanForm.itinerary.filter((_, idx) => idx !== dIdx)
                                  .map((item, idx) => ({ ...item, day: idx + 1 }));
                                setNewTripPlanForm({ ...newTripPlanForm, itinerary: updated });
                              }}
                              className="text-xs text-red-500 hover:text-red-700 font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Remove Day
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-bold text-gray-700 mb-1">Day Title</label>
                            <input
                              type="text"
                              value={dayItem.title}
                              onChange={(e) => {
                                const updated = [...newTripPlanForm.itinerary];
                                updated[dIdx].title = e.target.value;
                                setNewTripPlanForm({ ...newTripPlanForm, itinerary: updated });
                              }}
                              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs font-bold outline-none focus:border-rose-500"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-gray-700 mb-1">Itinerary Place / Spot Name</label>
                            <input
                              type="text"
                              placeholder="e.g. Fort Amber / Munnar Tea Gardens"
                              value={dayItem.placeName}
                              onChange={(e) => {
                                const updated = [...newTripPlanForm.itinerary];
                                updated[dIdx].placeName = e.target.value;
                                setNewTripPlanForm({ ...newTripPlanForm, itinerary: updated });
                              }}
                              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs font-medium outline-none focus:border-rose-500"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-gray-700 mb-1">Schedule & Activities Description</label>
                          <textarea
                            rows={2}
                            value={dayItem.desc}
                            onChange={(e) => {
                              const updated = [...newTripPlanForm.itinerary];
                              updated[dIdx].desc = e.target.value;
                              setNewTripPlanForm({ ...newTripPlanForm, itinerary: updated });
                            }}
                            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs font-medium outline-none focus:border-rose-500 resize-none"
                          />
                        </div>

                        {/* Place Photo Picker */}
                        <div className="flex flex-col sm:flex-row gap-3 items-center">
                          <div className="flex-1 w-full">
                            <label className="block text-[11px] font-bold text-gray-700 mb-1">Itinerary Place Photo URL</label>
                            <input
                              type="text"
                              placeholder="Photo URL or keyword (e.g. lake, mountain, fort)"
                              value={dayItem.photo}
                              onChange={(e) => {
                                const updated = [...newTripPlanForm.itinerary];
                                updated[dIdx].photo = e.target.value;
                                setNewTripPlanForm({ ...newTripPlanForm, itinerary: updated });
                              }}
                              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs font-medium outline-none focus:border-rose-500"
                            />
                          </div>
                          <div className="w-24 h-16 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shrink-0 shadow-2xs">
                            <img src={getImageUrl(dayItem.photo || dayItem.placeName)} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                        </div>

                        {/* Meals & Stay */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                          <div>
                            <label className="block text-[11px] font-bold text-gray-700 mb-1">Meals Included</label>
                            <div className="flex gap-3 text-xs font-semibold text-gray-700 pt-1">
                              {['Breakfast', 'Lunch', 'Dinner'].map((meal) => {
                                const isChecked = dayItem.meals?.includes(meal);
                                return (
                                  <label key={meal} className="flex items-center gap-1 cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={isChecked}
                                      onChange={(e) => {
                                        const updated = [...newTripPlanForm.itinerary];
                                        let mealsList = updated[dIdx].meals || [];
                                        if (e.target.checked) {
                                          mealsList = [...mealsList, meal];
                                        } else {
                                          mealsList = mealsList.filter(m => m !== meal);
                                        }
                                        updated[dIdx].meals = mealsList;
                                        setNewTripPlanForm({ ...newTripPlanForm, itinerary: updated });
                                      }}
                                      className="rounded text-rose-600 focus:ring-rose-500"
                                    />
                                    {meal === 'Breakfast' ? '☕ Breakfast' : meal === 'Lunch' ? '🍱 Lunch' : '🍲 Dinner'}
                                  </label>
                                );
                              })}
                            </div>
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-gray-700 mb-1">Overnight Stay / Hotel Name</label>
                            <input
                              type="text"
                              placeholder="e.g. Munnar Spice Valley Resort"
                              value={dayItem.stay}
                              onChange={(e) => {
                                const updated = [...newTripPlanForm.itinerary];
                                updated[dIdx].stay = e.target.value;
                                setNewTripPlanForm({ ...newTripPlanForm, itinerary: updated });
                              }}
                              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs font-medium outline-none focus:border-rose-500"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step 4: Inclusions & Exclusions */}
                <div className="bg-slate-50/80 p-6 rounded-3xl border border-slate-100 space-y-4">
                  <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" /> 4. Inclusions & Exclusions
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-emerald-800 mb-1">Inclusions (Comma-separated)</label>
                      <textarea
                        rows={2}
                        value={newTripPlanForm.inclusions}
                        onChange={(e) => setNewTripPlanForm({...newTripPlanForm, inclusions: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-emerald-500 bg-white font-medium text-xs resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-rose-800 mb-1">Exclusions (Comma-separated)</label>
                      <textarea
                        rows={2}
                        value={newTripPlanForm.exclusions}
                        onChange={(e) => setNewTripPlanForm({...newTripPlanForm, exclusions: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white font-medium text-xs resize-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-gray-100 flex flex-col sm:flex-row justify-end items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowCreateTripModal(false)}
                  className="w-full sm:w-auto px-6 py-3 border border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!newTripPlanForm.title || !newTripPlanForm.price) {
                      alert("Please enter a trip title and price!");
                      return;
                    }
                    const numPrice = parseInt(newTripPlanForm.price) || 22500;
                    const formattedPrice = `₹${numPrice.toLocaleString('en-IN')}`;
                    const newTrip = {
                      id: Date.now(),
                      title: newTripPlanForm.title,
                      destination: newTripPlanForm.destination || 'Kerala',
                      type: newTripPlanForm.type || 'Nature',
                      price: formattedPrice,
                      capacity: parseInt(newTripPlanForm.capacity) || 12,
                      dates: newTripPlanForm.dates || 'Upcoming Trip',
                      img: newTripPlanForm.img,
                      agency: { name: agencyProfile.name || 'TripMate Travel Agency', rating: 4.9, verified: true },
                      overview: newTripPlanForm.overview,
                      costBreakdown: [
                        { item: 'Accommodation & Stay', cost: `₹${(parseInt(newTripPlanForm.costBreakdown.stay) || Math.round(numPrice * 0.45)).toLocaleString('en-IN')}` },
                        { item: 'Local Transport & Transfers', cost: `₹${(parseInt(newTripPlanForm.costBreakdown.travel) || Math.round(numPrice * 0.2)).toLocaleString('en-IN')}` },
                        { item: 'Food & Daily Meals', cost: `₹${(parseInt(newTripPlanForm.costBreakdown.food) || Math.round(numPrice * 0.2)).toLocaleString('en-IN')}` },
                        { item: 'Activities & Sightseeing Passes', cost: `₹${(parseInt(newTripPlanForm.costBreakdown.taxes) || Math.round(numPrice * 0.1)).toLocaleString('en-IN')}` },
                        { item: 'Taxes & Guide Charges', cost: `₹${(parseInt(newTripPlanForm.costBreakdown.taxes) || Math.round(numPrice * 0.05)).toLocaleString('en-IN')}` }
                      ],
                      itinerary: newTripPlanForm.itinerary,
                      inclusions: newTripPlanForm.inclusions ? newTripPlanForm.inclusions.split(',') : [],
                      exclusions: newTripPlanForm.exclusions ? newTripPlanForm.exclusions.split(',') : []
                    };
                    setPublishedAgencyTrips([newTrip, ...publishedAgencyTrips]);
                    setShowCreateTripModal(false);
                    alert("🎉 Trip Plan Published Live! Travellers across the platform can now view the full itinerary, place photos, money split, and book!");
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-rose-600 to-rose-500 text-white rounded-xl font-bold hover:from-rose-700 hover:to-rose-600 transition-all shadow-lg shadow-rose-500/20 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Compass className="w-5 h-5" />
                  Publish Live for All Travellers
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

      </AnimatePresence>
  </div>
);
}
