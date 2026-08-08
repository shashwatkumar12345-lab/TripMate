const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/className="md:hidden fixed bottom-0 w-full bg-white\/60 backdrop-blur-xl border border-white\/50 shadow-\[0_8px_30px_rgb\(0,0,0,0.04\)\] hover:-translate-y-1 hover:shadow-\[0_8px_30px_rgb\(0,0,0,0.12\)\] transition-all duration-300 border-t border-gray-200 flex justify-around items-center pb-safe pt-2 z-40 shadow-\[0_-4px_6px_-1px_rgba\(0,0,0,0.05\)\] overflow-x-auto"/g, 'className="md:hidden fixed bottom-0 w-full bg-white/80 backdrop-blur-xl border-t border-white/50 flex justify-around items-center pb-safe pt-2 z-50 shadow-[0_-4px_12px_rgba(0,0,0,0.05)] overflow-x-auto"');

content = content.replace(/className="md:hidden fixed bottom-0 w-full bg-white\/60 backdrop-blur-xl border border-white\/50 shadow-\[0_8px_30px_rgb\(0,0,0,0.04\)\] hover:-translate-y-1 hover:shadow-\[0_8px_30px_rgb\(0,0,0,0.12\)\] transition-all duration-300 border-t border-gray-200 flex justify-around items-center pb-safe pt-2 z-40 shadow-\[0_-4px_6px_-1px_rgba\(0,0,0,0.05\)\]"/g, 'className="md:hidden fixed bottom-0 w-full bg-white/80 backdrop-blur-xl border-t border-white/50 flex justify-around items-center pb-safe pt-2 z-50 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]"');

fs.writeFileSync('src/App.tsx', content);
