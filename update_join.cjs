const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// First replace the initial state of joinForm
content = content.replace(
  /const \[joinForm, setJoinForm\] = useState\(\{ name: '', age: '', gender: '', extraDetails: '' \}\);/g,
  'const [joinForm, setJoinForm] = useState({ name: "", age: "", gender: "", extraDetails: "", travelers: 1 });'
);

// Add Travelers selector and update submit logic
const joinFormRegex = /<label className="block text-sm font-bold text-gray-700 mb-1">Participant Name<\/label>(.*?)let \[filled, total\] = selectedGroupTrip\.size\.split\('\/'\)\.map\(Number\);\s*if \(filled < total\) filled \+= 1;/s;

content = content.replace(joinFormRegex, `<label className="block text-sm font-bold text-gray-700 mb-1">Participant Name</label>$1let [filled, total] = selectedGroupTrip.size.split('/').map(Number);
                    let spotsToTake = joinForm.travelers || 1;
                    if (filled + spotsToTake <= total) {
                      filled += spotsToTake;
                    } else {
                      filled = total;
                    }`);

const extraDetailsDiv = /<div>\s*<label className="block text-sm font-bold text-gray-700 mb-1">Extra Details \/ Medical Info<\/label>.*?<\/div>/s;
content = content.replace(extraDetailsDiv, (match) => {
    return `<div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Number of People Joining</label>
                  <input type="number" min="1" value={joinForm.travelers} onChange={(e) => setJoinForm({...joinForm, travelers: parseInt(e.target.value) || 1})} className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/50 backdrop-blur-sm mb-4" />
                </div>\n                ` + match;
});

fs.writeFileSync('src/App.tsx', content);
