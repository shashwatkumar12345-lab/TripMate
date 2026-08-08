const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Agency Portal text
content = content.replace(
  /<div className="flex items-center gap-1 mt-1 text-\[10px\] md:text-xs text-gray-400 font-bold uppercase tracking-widest">\s*<Briefcase className="w-3 h-3" \/> Agency Portal/s,
  '<div className="flex items-center gap-1 mt-1 ml-1 text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-widest">\\n                  <Briefcase className="w-3 h-3" /> Agency Portal'
);

// 2. Quotes button in desktop agency dashboard nav
content = content.replace(
  /<button \s*onClick=\{\(\) => setAgencyDashboardTab\('quotes'\)\} \s*className=\{`transition-colors flex items-center gap-1.5 \$\{agencyDashboardTab === 'quotes' \? 'text-rose-600' : 'hover:text-gray-900'\}`\}\s*>\s*<FileText className="w-3.5 h-3.5" \/> Quotes\s*<\/button>/s,
  `<button 
                onClick={() => setAgencyDashboardTab('quotes')} 
                className={\`transition-colors flex items-center gap-1.5 ml-1 \${agencyDashboardTab === 'quotes' ? 'text-rose-600' : 'hover:text-gray-900'}\`}
              >
                <FileText className="w-3.5 h-3.5" /> Quotes
              </button>`
);

fs.writeFileSync('src/App.tsx', content);
