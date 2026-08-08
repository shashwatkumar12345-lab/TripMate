const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const regex = /onClick=\{\(\) => \{\s*if \(selectedGroupTrip\.isJoined\) return;\s*let \[filled, total\] = selectedGroupTrip\.size\.split\('\/'\)\.map\(Number\);\s*if \(filled < total\) filled \+= 1;\s*const updatedTrip = \{\s*\.\.\.selectedGroupTrip,\s*size: \`\$\{filled\}\/\$\{total\}\`,\s*isJoined: true,\s*coTravellers: \[\s*\.\.\.selectedGroupTrip\.coTravellers,\s*\{ id: Date\.now\(\), name: 'You', age: 28, gender: '-', photo: getImageUrl\('travel'\) \}\s*\]\s*\};\s*setSelectedGroupTrip\(updatedTrip\);\s*setGroupTrips\(groupTrips\.map\(t => t\.id === updatedTrip\.id \? \{ \.\.\.t, size: updatedTrip\.size \} : t\)\);\s*alert\('Successfully joined the group trip!'\);\s*\}\}/s;

content = content.replace(regex, "onClick={() => { if (!selectedGroupTrip.isJoined) setShowJoinModal(true); }}");

fs.writeFileSync('src/App.tsx', content);
