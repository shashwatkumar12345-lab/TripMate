const fs = require('fs');
const content = fs.readFileSync('src/App.tsx', 'utf8');

const hook = `
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab, agencyDashboardTab, activeProfileSection, selectedTrip, selectedGroupTrip, selectedDestination]);

`;

const target = "  const handleSearchExecute = () => {";
const newContent = content.replace(target, hook + target);

fs.writeFileSync('src/App.tsx', newContent);
