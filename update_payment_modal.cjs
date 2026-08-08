const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Add Smartphone, Landmark, QrCode, Wallet to lucide-react import
content = content.replace(
  "import { Bell, Search, Star, ShieldCheck, Users, Calendar, Home, Compass, MessageSquare, User, MapPin, Navigation, ChevronDown, Settings, LogOut, Heart, Map, Camera, LayoutDashboard, Briefcase, BarChart3, CheckCircle2, Clock, TrendingUp, Plus, Edit, Trash2, Globe, Building2, Mail, Phone, FileText, Check, ArrowRight, Upload, Info, X, CreditCard } from 'lucide-react';",
  "import { Bell, Search, Star, ShieldCheck, Users, Calendar, Home, Compass, MessageSquare, User, MapPin, Navigation, ChevronDown, Settings, LogOut, Heart, Map, Camera, LayoutDashboard, Briefcase, BarChart3, CheckCircle2, Clock, TrendingUp, Plus, Edit, Trash2, Globe, Building2, Mail, Phone, FileText, Check, ArrowRight, Upload, Info, X, CreditCard, Smartphone, Landmark, QrCode, Wallet } from 'lucide-react';"
);

// 2. Update initial traveller payment methods
const oldTravellerMethods = `const [travellerPaymentMethods, setTravellerPaymentMethods] = useState([\n    { id: 1, type: 'Credit Card', details: 'Visa **** 4242', isDefault: true },\n    { id: 2, type: 'UPI', details: 'traveller@upi', isDefault: false }\n  ]);`;
const newTravellerMethods = `const [travellerPaymentMethods, setTravellerPaymentMethods] = useState([\n    { id: 1, type: 'UPI / Payment App', paymentApp: 'Google Pay', upiId: 'shashwat@okaxis', details: 'Google Pay (shashwat@okaxis)', isDefault: true },\n    { id: 2, type: 'Credit Card', cardHolder: 'Shashwat Kumar', cardNumber: '4532890123454242', expiry: '08/28', details: 'Shashwat Kumar · **** 4242', isDefault: false },\n    { id: 3, type: 'UPI / Payment App', paymentApp: 'PhonePe', upiId: '9876543210@ybl', details: 'PhonePe (9876543210@ybl)', isDefault: false }\n  ]);`;

content = content.replace(oldTravellerMethods, newTravellerMethods);

// 3. Update paymentForm initial state
const oldPaymentFormState = `const [paymentForm, setPaymentForm] = useState({ type: 'Bank Account', details: '', bankName: '', accountName: '', accountNumber: '', ifsc: '', upiId: '', isDefault: false });`;
const newPaymentFormState = `const [paymentForm, setPaymentForm] = useState({ type: 'UPI / Payment App', paymentApp: 'Google Pay', upiId: '', cardHolder: '', cardNumber: '', expiry: '', cvv: '', netBankingBank: 'HDFC Bank', bankName: '', accountName: '', accountNumber: '', ifsc: '', isDefault: false, details: '' });`;

content = content.replace(oldPaymentFormState, newPaymentFormState);

// 4. Update Add New button onClick handler in profile
const oldAddNewClick = `setEditingPaymentMethod(null);\n                          setPaymentForm({ type: 'Credit Card', details: '', bankName: '', accountName: '', accountNumber: '', ifsc: '', upiId: '', isDefault: false });\n                          setShowTravellerPaymentModal(true);`;
const newAddNewClick = `setEditingPaymentMethod(null);\n                          setPaymentForm({ type: 'UPI / Payment App', paymentApp: 'Google Pay', upiId: '', cardHolder: '', cardNumber: '', expiry: '', cvv: '', netBankingBank: 'HDFC Bank', bankName: '', accountName: '', accountNumber: '', ifsc: '', isDefault: false, details: '' });\n                          setShowTravellerPaymentModal(true);`;

content = content.replace(oldAddNewClick, newAddNewClick);

// 5. Update payment icon rendering in Traveller profile list
content = content.replace(
  "{method.type === 'Credit Card' || method.type === 'Debit Card' ? <CreditCard className=\"w-5 h-5\" /> : <Building2 className=\"w-5 h-5\" />}",
  "{method.type.includes('Card') ? <CreditCard className=\"w-5 h-5 text-rose-600\" /> : method.type.includes('UPI') || method.paymentApp ? <Smartphone className=\"w-5 h-5 text-emerald-600\" /> : <Landmark className=\"w-5 h-5 text-indigo-600\" />}"
);

// Write updated file
fs.writeFileSync('src/App.tsx', content);
console.log('App.tsx step 1-5 updated successfully');
