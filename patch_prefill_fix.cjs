const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace("const [editForm, setEditForm] = useState(userProfile);\\n", "const [editForm, setEditForm] = useState(userProfile);\n");

fs.writeFileSync('src/App.tsx', content);
