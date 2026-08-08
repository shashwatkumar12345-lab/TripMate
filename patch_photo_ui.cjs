const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const regex = /<div className="w-full px-4 py-3 rounded-xl border border-dashed border-gray-300 bg-white text-center text-sm text-gray-500 cursor-pointer hover:border-rose-500 transition-colors flex items-center justify-center gap-2">\s*<Camera className="w-4 h-4" \/> Click to upload photo\s*<\/div>/s;

const newUI = `{traveler.photo ? (
                          <div className="flex items-center gap-4 p-2 border border-gray-200 rounded-xl bg-white">
                            <img src={traveler.photo} alt="Traveler" className="w-12 h-12 rounded-full object-cover" />
                            <div className="text-sm font-medium text-gray-700 flex-1 flex flex-col">
                              <span>Photo Fetched via Profile</span>
                              <button onClick={() => {
                                const newTravelers = [...joinForm.travelers];
                                newTravelers[index].photo = null;
                                setJoinForm({ ...joinForm, travelers: newTravelers });
                              }} className="text-xs text-rose-500 text-left hover:underline w-fit">Remove / Change</button>
                            </div>
                          </div>
                        ) : (
                          <div className="w-full px-4 py-3 rounded-xl border border-dashed border-gray-300 bg-white text-center text-sm text-gray-500 cursor-pointer hover:border-rose-500 transition-colors flex items-center justify-center gap-2">
                            <Camera className="w-4 h-4" /> Click to upload photo
                          </div>
                        )}`;

content = content.replace(regex, newUI);
fs.writeFileSync('src/App.tsx', content);
