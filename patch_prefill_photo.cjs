const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const regex = /newTravelers\[0\] = \{\s*\.\.\.newTravelers\[0\],\s*name: userProfile\.name,\s*age: userProfile\.age \|\| '',\s*gender: userProfile\.gender \|\| ''\s*\};/s;

content = content.replace(regex, `newTravelers[0] = {
            ...newTravelers[0],
            name: userProfile.name,
            age: userProfile.age || '',
            gender: userProfile.gender || '',
            photo: userProfile.profileImage || null
          };`);

fs.writeFileSync('src/App.tsx', content);
