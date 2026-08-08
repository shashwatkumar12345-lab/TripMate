const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetModalStart = '<AnimatePresence>\n        {showAgencyPaymentModal && (';
const targetModalEnd = 'setShowAgencyPaymentModal(false);\n                  }}\n                  className="w-full bg-rose-600/90 backdrop-blur-md border border-rose-500/50 shadow-lg text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 hover:bg-rose-600 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1 shadow-lg shadow-rose-200 mt-4"\n                >\n                  Save Method\n                </button>\n              </div>\n            </motion.div>\n          </motion.div>\n        )}\n      </AnimatePresence>';

const startIndex = content.indexOf(targetModalStart);
const endIndex = content.indexOf(targetModalEnd);

if (startIndex === -1 || endIndex === -1) {
  console.error("Could not find targets:", { startIndex, endIndex });
  process.exit(1);
}

const newAgencyModalCode = `<AnimatePresence>
        {showAgencyPaymentModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 overflow-y-auto py-10"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white/80 backdrop-blur-xl border border-white/50 shadow-2xl rounded-3xl p-6 md:p-8 w-full max-w-lg my-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-gray-900">{editingPaymentMethod ? 'Edit Payout Method' : 'Add Payout Method'}</h3>
                <button onClick={() => setShowAgencyPaymentModal(false)} className="p-2 hover:bg-white/30 backdrop-blur-md border border-white/30 shadow-sm hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 rounded-full transition-colors">
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              <div className="space-y-5 max-h-[75vh] overflow-y-auto pr-1">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Payout Method Type</label>
                  <select 
                    value={paymentForm.type}
                    onChange={(e) => setPaymentForm({...paymentForm, type: e.target.value})}
                    className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all text-gray-900 font-medium"
                  >
                    <option value="Bank Account">Bank Account / Wire Transfer</option>
                    <option value="UPI / Payment App">UPI / Payment App (Google Pay, PhonePe, Paytm, BHIM)</option>
                  </select>
                </div>

                {/* BANK ACCOUNT */}
                {paymentForm.type === 'Bank Account' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Bank Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. HDFC Bank"
                        value={paymentForm.bankName || ''}
                        onChange={(e) => setPaymentForm({...paymentForm, bankName: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Account Holder Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Agency Name"
                        value={paymentForm.accountName || ''}
                        onChange={(e) => setPaymentForm({...paymentForm, accountName: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">Account Number</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 12345678901234"
                        value={paymentForm.accountNumber || ''}
                        onChange={(e) => setPaymentForm({...paymentForm, accountNumber: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">IFSC Code</label>
                      <input 
                        type="text" 
                        placeholder="e.g. HDFC0001234"
                        value={paymentForm.ifsc || ''}
                        onChange={(e) => setPaymentForm({...paymentForm, ifsc: e.target.value})}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all font-mono uppercase"
                      />
                    </div>
                  </div>
                )}

                {/* UPI / PAYMENT APP */}
                {(paymentForm.type === 'UPI / Payment App' || paymentForm.type === 'UPI') && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Select Payment App</label>
                      <div className="grid grid-cols-3 gap-2.5">
                        {[
                          { name: 'Google Pay', icon: '🔵', bg: 'bg-blue-50 border-blue-200 text-blue-700' },
                          { name: 'PhonePe', icon: '🟣', bg: 'bg-purple-50 border-purple-200 text-purple-700' },
                          { name: 'Paytm', icon: '🔷', bg: 'bg-sky-50 border-sky-200 text-sky-700' },
                          { name: 'BHIM UPI', icon: '🟠', bg: 'bg-orange-50 border-orange-200 text-orange-700' },
                          { name: 'Amazon Pay', icon: '🟡', bg: 'bg-amber-50 border-amber-200 text-amber-800' },
                          { name: 'Other UPI', icon: '⚡', bg: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
                        ].map((app) => (
                          <button
                            key={app.name}
                            type="button"
                            onClick={() => setPaymentForm({ ...paymentForm, paymentApp: app.name })}
                            className={\`p-3 rounded-2xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer \${
                              (paymentForm.paymentApp || 'Google Pay') === app.name 
                                ? \`ring-2 ring-rose-500 shadow-md \${app.bg}\` 
                                : 'bg-white/40 border-gray-200 text-gray-700 hover:bg-white/80'
                            }\`}
                          >
                            <span className="text-base">{app.icon}</span>
                            <span className="truncate w-full text-center">{app.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5 ml-1">
                        {(paymentForm.paymentApp || 'Google Pay')} VPA / UPI ID or Mobile
                      </label>
                      <div className="relative flex items-center">
                        <Smartphone className="w-5 h-5 absolute left-3.5 text-gray-400" />
                        <input 
                          type="text" 
                          placeholder="e.g. agency@okaxis or 9876543210"
                          value={paymentForm.upiId || ''}
                          onChange={(e) => setPaymentForm({...paymentForm, upiId: e.target.value})}
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-white/40 outline-none focus:border-rose-500 bg-white/60 backdrop-blur-md shadow-sm transition-all"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 pt-2">
                  <input 
                    type="checkbox" 
                    id="isDefaultAgency"
                    checked={paymentForm.isDefault}
                    onChange={(e) => setPaymentForm({...paymentForm, isDefault: e.target.checked})}
                    className="w-5 h-5 rounded text-rose-600 focus:ring-rose-500 cursor-pointer"
                  />
                  <label htmlFor="isDefaultAgency" className="text-sm font-medium text-gray-700 cursor-pointer">Set as default payout method</label>
                </div>

                <button 
                  onClick={() => {
                    let detailsStr = '';
                    if (paymentForm.type === 'Bank Account') {
                      const last4 = paymentForm.accountNumber ? paymentForm.accountNumber.slice(-4) : '1234';
                      detailsStr = \`\${paymentForm.bankName || 'Bank'} **** \${last4}\`;
                    } else {
                      const app = paymentForm.paymentApp || 'Google Pay';
                      const id = paymentForm.upiId || 'agency@upi';
                      detailsStr = \`\${app} (\${id})\`;
                    }

                    const updatedForm = { ...paymentForm, details: detailsStr };

                    if (editingPaymentMethod) {
                      setAgencyPaymentMethods(agencyPaymentMethods.map(m => m.id === editingPaymentMethod.id ? { ...updatedForm, id: m.id } : m));
                    } else {
                      setAgencyPaymentMethods([...agencyPaymentMethods, { ...updatedForm, id: Date.now() }]);
                    }
                    setShowAgencyPaymentModal(false);
                  }}
                  className="w-full bg-rose-600/90 backdrop-blur-md border border-rose-500/50 shadow-lg text-white py-4 rounded-xl font-bold hover:bg-rose-700 transition-all duration-300 hover:bg-rose-600 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-1 shadow-lg shadow-rose-200 mt-4 cursor-pointer"
                >
                  Save Method
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>`;

content = content.slice(0, startIndex) + newAgencyModalCode + content.slice(endIndex + targetModalEnd.length);

fs.writeFileSync('src/App.tsx', content);
console.log("Successfully replaced showAgencyPaymentModal!");
