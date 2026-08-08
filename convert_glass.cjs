const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Clean up messy duplicate glassmorphism class names in modals
content = content.replace(
  /transition-all duration-300\/60 backdrop-blur-lg border border-white\/50 shadow-\[0_8px_30px_rgb\(0,0,0,0\.04\)\]/g,
  'transition-all duration-300'
);

// Update Join Modal inputs to full glassmorphic style
content = content.replace(
  /className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white"/g,
  'className="w-full px-4 py-3 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/40 backdrop-blur-md shadow-sm transition-all"'
);

content = content.replace(
  'className="flex items-center gap-4 p-2 border border-gray-200 rounded-xl bg-white"',
  'className="flex items-center gap-4 p-2 border border-white/40 rounded-xl bg-white/40 backdrop-blur-md shadow-sm"'
);

content = content.replace(
  'className="w-full px-4 py-3 rounded-xl border border-dashed border-gray-300 bg-white text-center text-sm text-gray-500 cursor-pointer hover:border-rose-500 transition-colors flex items-center justify-center gap-2"',
  'className="w-full px-4 py-3 rounded-xl border border-dashed border-gray-300/60 bg-white/40 backdrop-blur-md text-center text-sm text-gray-500 cursor-pointer hover:border-rose-500 transition-colors flex items-center justify-center gap-2 shadow-sm"'
);

content = content.replace(
  'className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white resize-none text-sm"',
  'className="w-full px-4 py-3 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/40 backdrop-blur-md shadow-sm transition-all resize-none text-sm"'
);

// Booking modal inputs
content = content.replace(
  /className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white\/50 backdrop-blur-sm"/g,
  'className="w-full px-4 py-3 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/40 backdrop-blur-md shadow-sm transition-all"'
);

fs.writeFileSync('src/App.tsx', content);
