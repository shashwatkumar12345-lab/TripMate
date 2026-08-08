const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const useEffectsToAdd = `
  useEffect(() => {
    if (showBookingModal) {
      setBookingForm(prev => ({
        ...prev,
        name: userProfile.name,
        email: userProfile.email,
        phone: userProfile.phone
      }));
    }
  }, [showBookingModal, userProfile]);

  useEffect(() => {
    if (showJoinModal) {
      setJoinForm(prev => {
        const newTravelers = [...prev.travelers];
        if (newTravelers.length > 0) {
          newTravelers[0] = {
            ...newTravelers[0],
            name: userProfile.name,
            age: userProfile.age || '',
            gender: userProfile.gender || ''
          };
        }
        return { ...prev, travelers: newTravelers };
      });
    }
  }, [showJoinModal, userProfile]);
`;

// Insert after the initial hooks, let's find a good place.
const hookAnchor = "const [editForm, setEditForm] = useState(userProfile);";
content = content.replace(hookAnchor, hookAnchor + '\\n' + useEffectsToAdd);

fs.writeFileSync('src/App.tsx', content);
