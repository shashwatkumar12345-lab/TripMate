const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(
  /<button \s*onClick=\{\(\) => setAgencyDashboardTab\('quotes'\)\} \s*className=\{`transition-colors flex items-center gap-1.5 \$\{agencyDashboardTab === 'quotes' \? 'text-rose-600' : 'hover:text-gray-900'\}`\}\s*>/s,
  `<button 
                onClick={() => setAgencyDashboardTab('quotes')} 
                className={\`transition-colors flex items-center gap-1.5 ml-1 \${agencyDashboardTab === 'quotes' ? 'text-rose-600' : 'hover:text-gray-900'}\`}
              >`
);
fs.writeFileSync('src/App.tsx', content);
