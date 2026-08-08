const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Replace sticky with fixed top-0 left-0 right-0 z-40 in headers
content = content.replace(
  '<header className="bg-white/70 backdrop-blur-xl border-b border-white/50 sticky top-0 z-30 shadow-sm">',
  '<header className="bg-white/70 backdrop-blur-xl border-b border-white/50 fixed top-0 left-0 right-0 z-40 shadow-sm">'
);

content = content.replace(
  '<header className="bg-white/70 backdrop-blur-xl border-b border-white/50 sticky top-0 z-30 shadow-sm">',
  '<header className="bg-white/70 backdrop-blur-xl border-b border-white/50 fixed top-0 left-0 right-0 z-40 shadow-sm">'
);

// Add top padding to agency main content so it doesn't get covered by fixed header
content = content.replace(
  '<main className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-8">',
  '<main className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 pb-8 pt-20 md:pt-24">'
);

// Add top padding to traveller main content
content = content.replace(
  '<main className="max-w-7xl mx-auto">',
  '<main className="max-w-7xl mx-auto pt-20 md:pt-24">'
);

// Fix overflow-hidden to overflow-x-clip on outer containers
content = content.replace(
  'relative overflow-hidden',
  'relative overflow-x-clip'
);

content = content.replace(
  'relative overflow-hidden',
  'relative overflow-x-clip'
);

fs.writeFileSync('src/App.tsx', content);
