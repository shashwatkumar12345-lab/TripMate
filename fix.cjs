const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(
  '<div className="flex items-center gap-1 mt-1 ml-1 text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-widest">\\n                  <Briefcase className="w-3 h-3" /> Agency Portal',
  '<div className="flex items-center gap-1 mt-1 ml-1 text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-widest">\n                  <Briefcase className="w-3 h-3" /> Agency Portal'
);
fs.writeFileSync('src/App.tsx', content);
