const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(
  '<button onClick={() => setShowBookingModal(false)} className="p-2 hover:bg-white/50 rounded-full transition-colors">',
  '<button onClick={() => setShowBookingModal(false)} className="p-2 hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-full transition-colors">'
);

content = content.replace(
  '<button onClick={() => setShowJoinModal(false)} className="p-2 hover:bg-white/50 rounded-full transition-colors">',
  '<button onClick={() => setShowJoinModal(false)} className="p-2 hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-full transition-colors">'
);

fs.writeFileSync('src/App.tsx', content);
