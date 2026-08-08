const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const regex = /<button onClick=\{\(\) => \{\s*alert\("Booking confirmed!"\);\s*setShowBookingModal\(false\);\s*setActiveTab\('profile'\);\s*setActiveProfileSection\('bookings'\);\s*\}\} className="w-full bg-rose-600\/90 text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 mt-4 shadow-lg shadow-rose-200">/s;

const newHandler = `<button onClick={() => {
                  const totalPrice = parseInt(selectedTrip.price.replace(/,/g, '').replace('₹', '')) * bookingForm.travelers;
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
                  alert("Booking confirmed!");
                  setShowBookingModal(false);
                  setActiveTab('profile');
                  setActiveProfileSection('bookings');
                }} className="w-full bg-rose-600/90 text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 mt-4 shadow-lg shadow-rose-200">`;

content = content.replace(regex, newHandler);
fs.writeFileSync('src/App.tsx', content);
