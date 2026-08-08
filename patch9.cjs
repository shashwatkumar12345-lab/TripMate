const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const hook = `  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingForm, setBookingForm] = useState({ name: '', email: '', phone: '', travelers: 1, date: '', requests: '' });
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [joinForm, setJoinForm] = useState({ name: '', age: '', gender: '', extraDetails: '' });
`;

content = content.replace('  const [showSplash, setShowSplash] = useState(true);', hook + '  const [showSplash, setShowSplash] = useState(true);');

// Replace Book Now button
const bookNowRegex = /<button className="flex-1 bg-gray-900 text-white py-3 px-4 rounded-xl font-bold hover:bg-gray-800 transition-colors">\s*Book Now\s*<\/button>/g;
content = content.replace(bookNowRegex, `<button onClick={() => setShowBookingModal(true)} className="flex-1 bg-gray-900 text-white py-3 px-4 rounded-xl font-bold hover:bg-gray-800 transition-colors hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                        Book Now
                      </button>`);

// Replace Join Trip button logic
const joinTripRegex = /onClick=\{\(\) => \{\s*let \[filled, total\] = selectedGroupTrip\.size.*?alert\('Successfully joined the group trip!'\);\s*\}\}/s;
content = content.replace(joinTripRegex, `onClick={() => setShowJoinModal(true)}`);

fs.writeFileSync('src/App.tsx', content);
