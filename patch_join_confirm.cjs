const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const regex = /<button onClick=\{\(\) => \{\s*let \[filled, total\] = selectedGroupTrip\.size\.split\('\/'\)\.map\(Number\);\s*let spotsToTake = joinForm\.travelers\.length;\s*if \(filled \+ spotsToTake <= total\) \{\s*filled \+= spotsToTake;\s*\} else \{\s*filled = total;\s*\}\s*const newTravellersList = joinForm\.travelers\.map\(\(t, i\) => \(\{\s*id: Date\.now\(\) \+ i,\s*name: t\.name \|\| \(i === 0 \? 'You' : \`Guest \$\{i\}\`\),\s*age: parseInt\(t\.age\) \|\| 25,\s*gender: t\.gender \|\| '-',\s*photo: getImageUrl\('travel'\)\s*\}\)\);\s*const updatedTrip = \{\s*\.\.\.selectedGroupTrip,\s*size: \`\$\{filled\}\/\$\{total\}\`,\s*isJoined: true,\s*coTravellers: \[\s*\.\.\.selectedGroupTrip\.coTravellers,\s*\.\.\.newTravellersList\s*\]\s*\};\s*setSelectedGroupTrip\(updatedTrip\);\s*alert\('Successfully joined the group trip with ' \+ spotsToTake \+ ' people!'\);\s*setShowJoinModal\(false\);\s*\}\} className="w-full bg-rose-600\/90 text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 shadow-lg shadow-rose-200">\s*Confirm & Join Trip\s*<\/button>/s;

const newHandler = `<button onClick={() => {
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
                    photo: t.photo || getImageUrl('travel')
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
                  setGroupTrips(groupTrips.map(t => t.id === updatedTrip.id ? { ...t, size: updatedTrip.size, isJoined: true, coTravellers: updatedTrip.coTravellers } : t));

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
                  
                  alert('Successfully joined the group trip with ' + spotsToTake + ' people!');
                  setShowJoinModal(false);
                  setActiveTab('profile');
                  setActiveProfileSection('bookings');
                }} className="w-full bg-rose-600/90 text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 shadow-lg shadow-rose-200">
                  Confirm & Join Trip (Total: ₹{(parseInt(selectedGroupTrip.price.replace(/,/g, '').replace('₹', '')) * joinForm.travelers.length).toLocaleString()})
                </button>`;

content = content.replace(regex, newHandler);
fs.writeFileSync('src/App.tsx', content);
