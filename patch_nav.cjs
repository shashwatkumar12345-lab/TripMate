const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/className="min-h-screen bg-gradient-to-br from-rose-50 via-slate-50 to-teal-50 pb-20 md:pb-0 font-sans text-gray-900 relative overflow-hidden"/g, 'className="min-h-screen bg-gradient-to-br from-rose-50 via-slate-50 to-teal-50 pb-24 md:pb-0 font-sans text-gray-900 relative overflow-hidden"');

// Fix agency mobile nav
content = content.replace(/className="md:hidden fixed bottom-0 w-full bg-white\/80 backdrop-blur-xl border-t border-white\/50 flex justify-around items-center pb-safe pt-2 z-40 shadow-\[0_-4px_12px_-1px_rgba\(0,0,0,0.05\)\] overflow-x-auto"/g, 'className="md:hidden fixed bottom-0 w-full bg-white/80 backdrop-blur-xl border-t border-white/50 flex items-center justify-start sm:justify-around overflow-x-auto gap-1 px-2 pb-safe pt-2 z-40 shadow-[0_-4px_12px_-1px_rgba(0,0,0,0.05)] hide-scrollbar"');

content = content.replace(/className={\`flex flex-col items-center p-2 min-w-\[60px\] /g, 'className={`flex-shrink-0 flex flex-col items-center p-2 min-w-[64px] ');

fs.writeFileSync('src/App.tsx', content);
