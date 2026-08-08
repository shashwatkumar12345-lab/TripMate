const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(
  /const \[joinForm, setJoinForm\] = useState\(\{ name: "", age: "", gender: "", extraDetails: "", travelers: 1 \}\);/g,
  'const [joinForm, setJoinForm] = useState({ travelers: [{ name: "", age: "", gender: "", photo: null, extraDetails: "" }] });'
);

const joinModalRegex = /<AnimatePresence>\s*\{showJoinModal && selectedGroupTrip && \(.*?<\/AnimatePresence>/s;

const newJoinModal = `<AnimatePresence>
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
              <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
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
                        }} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white" placeholder="Name" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1">Age</label>
                          <input type="number" min="18" value={traveler.age} onChange={(e) => {
                            const newTravelers = [...joinForm.travelers];
                            newTravelers[index].age = e.target.value;
                            setJoinForm({ ...joinForm, travelers: newTravelers });
                          }} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white" placeholder="Age" />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1">Gender</label>
                          <select value={traveler.gender} onChange={(e) => {
                            const newTravelers = [...joinForm.travelers];
                            newTravelers[index].gender = e.target.value;
                            setJoinForm({ ...joinForm, travelers: newTravelers });
                          }} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white">
                            <option value="">Select</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Photo / ID (Required for new members)</label>
                        <div className="w-full px-4 py-3 rounded-xl border border-dashed border-gray-300 bg-white text-center text-sm text-gray-500 cursor-pointer hover:border-rose-500 transition-colors flex items-center justify-center gap-2">
                          <Camera className="w-4 h-4" /> Click to upload photo
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Medical Info / Details</label>
                        <textarea rows={2} value={traveler.extraDetails} onChange={(e) => {
                          const newTravelers = [...joinForm.travelers];
                          newTravelers[index].extraDetails = e.target.value;
                          setJoinForm({ ...joinForm, travelers: newTravelers });
                        }} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white resize-none text-sm" placeholder="Allergies, preferences?" />
                      </div>
                    </div>
                  </div>
                ))}
                
                <button onClick={() => {
                  setJoinForm({
                    ...joinForm, 
                    travelers: [...joinForm.travelers, { name: "", age: "", gender: "", photo: null, extraDetails: "" }]
                  });
                }} className="w-full py-3 rounded-xl border-2 border-dashed border-rose-200 text-rose-600 font-bold hover:bg-rose-50 transition-colors flex items-center justify-center gap-2">
                  + Add Another Person
                </button>
              </div>
              
              <div className="pt-6 mt-2 border-t border-gray-100">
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
                    name: t.name || (i === 0 ? 'You' : \`Guest \${i}\`),
                    age: parseInt(t.age) || 25,
                    gender: t.gender || '-',
                    photo: getImageUrl('travel')
                  }));

                  const updatedTrip = {
                    ...selectedGroupTrip,
                    size: \`\${filled}/\${total}\`,
                    isJoined: true,
                    coTravellers: [
                      ...selectedGroupTrip.coTravellers,
                      ...newTravellersList
                    ]
                  };
                  setSelectedGroupTrip(updatedTrip);
                  
                  alert('Successfully joined the group trip with ' + spotsToTake + ' people!');
                  setShowJoinModal(false);
                }} className="w-full bg-rose-600/90 text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 shadow-lg shadow-rose-200">
                  Confirm & Join Trip
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>`;

content = content.replace(joinModalRegex, newJoinModal);

fs.writeFileSync('src/App.tsx', content);
