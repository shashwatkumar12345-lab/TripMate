const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const bookingModal = `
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
              className="bg-white/80 backdrop-blur-xl border border-white/50 shadow-xl rounded-3xl p-6 md:p-8 w-full max-w-lg my-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-gray-900">Book {selectedTrip.destination}</h3>
                <button onClick={() => setShowBookingModal(false)} className="p-2 hover:bg-white/50 rounded-full transition-colors">
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                  <input type="text" value={bookingForm.name} onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/50 backdrop-blur-sm" placeholder="Your Name" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
                  <input type="email" value={bookingForm.email} onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/50 backdrop-blur-sm" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Phone</label>
                  <input type="tel" value={bookingForm.phone} onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/50 backdrop-blur-sm" placeholder="+91 98765 43210" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Travelers</label>
                    <input type="number" min="1" value={bookingForm.travelers} onChange={(e) => setBookingForm({...bookingForm, travelers: parseInt(e.target.value) || 1})} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/50 backdrop-blur-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Travel Date</label>
                    <input type="date" value={bookingForm.date} onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/50 backdrop-blur-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Special Requests</label>
                  <textarea rows={3} value={bookingForm.requests} onChange={(e) => setBookingForm({...bookingForm, requests: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/50 backdrop-blur-sm resize-none" placeholder="Any dietary requirements or special needs?" />
                </div>
                <button onClick={() => {
                  alert("Booking confirmed!");
                  setShowBookingModal(false);
                  setActiveTab('profile');
                  setActiveProfileSection('bookings');
                }} className="w-full bg-rose-600/90 text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 mt-4 shadow-lg shadow-rose-200">
                  Confirm Booking (Total: ₹{parseInt(selectedTrip.price.replace(/,/g, '').replace('₹', '')) * bookingForm.travelers})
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
              className="bg-white/80 backdrop-blur-xl border border-white/50 shadow-xl rounded-3xl p-6 md:p-8 w-full max-w-lg my-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-gray-900">Join {selectedGroupTrip.destination}</h3>
                <button onClick={() => setShowJoinModal(false)} className="p-2 hover:bg-white/50 rounded-full transition-colors">
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Participant Name</label>
                  <input type="text" value={joinForm.name} onChange={(e) => setJoinForm({...joinForm, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/50 backdrop-blur-sm" placeholder="Your Name or Guest Name" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Age</label>
                    <input type="number" min="18" value={joinForm.age} onChange={(e) => setJoinForm({...joinForm, age: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/50 backdrop-blur-sm" placeholder="Age" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Gender</label>
                    <select value={joinForm.gender} onChange={(e) => setJoinForm({...joinForm, gender: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/50 backdrop-blur-sm">
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Photo / ID Verification Upload (Optional)</label>
                  <div className="w-full px-4 py-3 rounded-xl border border-dashed border-gray-300 bg-white/50 backdrop-blur-sm text-center text-sm text-gray-500 cursor-pointer hover:border-rose-500">
                    Click to upload photo
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Extra Details / Medical Info</label>
                  <textarea rows={3} value={joinForm.extraDetails} onChange={(e) => setJoinForm({...joinForm, extraDetails: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/50 backdrop-blur-sm resize-none" placeholder="Any allergies or important info?" />
                </div>
                
                <div className="pt-2">
                  <button onClick={() => {
                    let [filled, total] = selectedGroupTrip.size.split('/').map(Number);
                    if (filled < total) filled += 1;
                    
                    const updatedTrip = {
                      ...selectedGroupTrip,
                      size: \`\${filled}/\${total}\`,
                      isJoined: true,
                      coTravellers: [
                        ...selectedGroupTrip.coTravellers,
                        { id: Date.now(), name: joinForm.name || 'You', age: joinForm.age || 25, gender: joinForm.gender || '-', photo: getImageUrl('travel') }
                      ]
                    };
                    setSelectedGroupTrip(updatedTrip);
                    
                    alert('Successfully joined the group trip!');
                    setShowJoinModal(false);
                  }} className="w-full bg-rose-600/90 text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 shadow-lg shadow-rose-200">
                    Confirm Join
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
`;

content = content.replace('      <AnimatePresence>\n        {showRatingModal && (', bookingModal + '\n      <AnimatePresence>\n        {showRatingModal && (');

fs.writeFileSync('src/App.tsx', content);
