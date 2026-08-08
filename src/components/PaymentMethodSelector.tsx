import React from 'react';
import { Smartphone, CreditCard, Landmark, Wallet, ShieldCheck, CheckCircle2, QrCode } from 'lucide-react';

interface SavedMethod {
  id: number;
  type: string;
  paymentApp?: string;
  upiId?: string;
  cardHolder?: string;
  cardNumber?: string;
  details?: string;
  isDefault?: boolean;
}

interface PaymentMethodSelectorProps {
  paymentType: 'upi' | 'card' | 'netbanking' | 'wallet';
  setPaymentType: (type: 'upi' | 'card' | 'netbanking' | 'wallet') => void;
  upiApp: string;
  setUpiApp: (app: string) => void;
  upiId: string;
  setUpiId: (id: string) => void;
  cardDetails: { number: string; expiry: string; cvv: string; name: string };
  setCardDetails: React.Dispatch<React.SetStateAction<{ number: string; expiry: string; cvv: string; name: string }>>;
  selectedBank: string;
  setSelectedBank: (bank: string) => void;
  selectedWallet: string;
  setSelectedWallet: (wallet: string) => void;
  savedMethods?: SavedMethod[];
  savedMethodId: number | 'new';
  setSavedMethodId: (id: number | 'new') => void;
}

export const PaymentMethodSelector: React.FC<PaymentMethodSelectorProps> = ({
  paymentType,
  setPaymentType,
  upiApp,
  setUpiApp,
  upiId,
  setUpiId,
  cardDetails,
  setCardDetails,
  selectedBank,
  setSelectedBank,
  selectedWallet,
  setSelectedWallet,
  savedMethods = [],
  savedMethodId,
  setSavedMethodId,
}) => {
  const upiAppsList = [
    { name: 'Google Pay', icon: '🟢', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    { name: 'PhonePe', icon: '🟣', bg: 'bg-purple-50 text-purple-700 border-purple-200' },
    { name: 'Paytm', icon: '🔵', bg: 'bg-sky-50 text-sky-700 border-sky-200' },
    { name: 'BHIM UPI', icon: '🟠', bg: 'bg-orange-50 text-orange-700 border-orange-200' },
  ];

  const popularBanks = [
    'HDFC Bank',
    'ICICI Bank',
    'State Bank of India',
    'Axis Bank',
    'Kotak Mahindra Bank',
  ];

  const allBanks = [
    'HDFC Bank',
    'ICICI Bank',
    'State Bank of India',
    'Axis Bank',
    'Kotak Mahindra Bank',
    'Punjab National Bank',
    'Bank of Baroda',
    'Canara Bank',
    'IDFC FIRST Bank',
    'IndusInd Bank',
    'YES Bank',
    'Union Bank of India',
  ];

  const walletsList = [
    { name: 'Paytm Wallet', desc: 'Instant 1-click checkout' },
    { name: 'Amazon Pay', desc: 'Pay using Amazon Pay balance' },
    { name: 'MobiKwik', desc: 'MobiKwik balance or ZIP' },
    { name: 'PhonePe Wallet', desc: 'Quick debit from PhonePe wallet' },
  ];

  return (
    <div className="space-y-4 pt-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
          <span>Payment Method</span>
        </label>
        <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>256-bit Encrypted</span>
        </div>
      </div>

      {/* Saved Payment Methods option if available */}
      {savedMethods.length > 0 && (
        <div className="space-y-2">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block">Saved Payment Methods</span>
          <div className="grid grid-cols-1 gap-2">
            {savedMethods.map((method) => {
              const isSelected = savedMethodId === method.id;
              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setSavedMethodId(method.id)}
                  className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                    isSelected
                      ? 'border-rose-500 bg-rose-50/60 shadow-sm'
                      : 'border-gray-200/90 hover:border-gray-300 bg-white/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`p-2 rounded-lg ${isSelected ? 'bg-rose-100 text-rose-600' : 'bg-gray-100 text-gray-600'}`}>
                      {method.type.includes('Card') ? (
                        <CreditCard className="w-4 h-4" />
                      ) : (
                        <Smartphone className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-900 truncate">
                        {method.details || method.upiId || method.paymentApp}
                      </p>
                      <p className="text-[10px] text-gray-500">
                        {method.type} {method.isDefault && '• Default'}
                      </p>
                    </div>
                  </div>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-rose-600 shrink-0" />}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setSavedMethodId('new')}
              className={`p-2.5 rounded-xl border border-dashed text-xs font-bold transition-all text-center ${
                savedMethodId === 'new'
                  ? 'border-rose-500 bg-rose-50/50 text-rose-600'
                  : 'border-gray-300 text-gray-600 hover:border-rose-400 hover:text-rose-600'
              }`}
            >
              + Use New / Other Payment Option
            </button>
          </div>
        </div>
      )}

      {/* Main Payment Categories if 'new' or no saved method */}
      {(savedMethodId === 'new' || savedMethods.length === 0) && (
        <div className="space-y-3">
          {/* Method Selector Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 bg-gray-100/80 backdrop-blur-md rounded-2xl border border-gray-200/60">
            <button
              type="button"
              onClick={() => setPaymentType('upi')}
              className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                paymentType === 'upi'
                  ? 'bg-white text-rose-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>UPI</span>
            </button>

            <button
              type="button"
              onClick={() => setPaymentType('card')}
              className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                paymentType === 'card'
                  ? 'bg-white text-rose-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>Card</span>
            </button>

            <button
              type="button"
              onClick={() => setPaymentType('netbanking')}
              className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                paymentType === 'netbanking'
                  ? 'bg-white text-rose-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Landmark className="w-3.5 h-3.5" />
              <span>Net Banking</span>
            </button>

            <button
              type="button"
              onClick={() => setPaymentType('wallet')}
              className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                paymentType === 'wallet'
                  ? 'bg-white text-rose-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Wallet className="w-3.5 h-3.5" />
              <span>Wallet</span>
            </button>
          </div>

          {/* UPI PANEL */}
          {paymentType === 'upi' && (
            <div className="p-3.5 bg-white/70 backdrop-blur-md rounded-2xl border border-gray-200/80 space-y-3">
              <span className="text-xs font-bold text-gray-700 block">Select UPI App or VPA</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {upiAppsList.map((app) => {
                  const active = upiApp === app.name;
                  return (
                    <button
                      key={app.name}
                      type="button"
                      onClick={() => {
                        setUpiApp(app.name);
                        if (!upiId) {
                          if (app.name === 'Google Pay') setUpiId('shashwat@okaxis');
                          else if (app.name === 'PhonePe') setUpiId('9876543210@ybl');
                          else if (app.name === 'Paytm') setUpiId('9876543210@paytm');
                          else setUpiId('9876543210@upi');
                        }
                      }}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                        active
                          ? 'border-rose-500 bg-rose-50 text-rose-700 shadow-sm'
                          : 'border-gray-200 bg-white/80 text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <span>{app.icon}</span>
                      <span className="truncate">{app.name}</span>
                    </button>
                  );
                })}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Enter {upiApp} ID / Mobile Number
                </label>
                <div className="relative flex items-center">
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder={
                      upiApp === 'Google Pay'
                        ? 'e.g. shashwat@okaxis or 9876543210'
                        : upiApp === 'PhonePe'
                        ? 'e.g. 9876543210@ybl'
                        : upiApp === 'Paytm'
                        ? 'e.g. 9876543210@paytm'
                        : 'e.g. 9876543210@upi'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/80 text-xs font-medium text-gray-800 shadow-sm"
                  />
                  <span className="absolute right-3 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                    VERIFIED
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 font-medium">
                <QrCode className="w-4 h-4 text-rose-500 shrink-0" />
                <span>You will receive a payment request notification on your {upiApp} mobile app.</span>
              </div>
            </div>
          )}

          {/* CARD PANEL */}
          {paymentType === 'card' && (
            <div className="p-3.5 bg-white/70 backdrop-blur-md rounded-2xl border border-gray-200/80 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-700">Credit / Debit Card Details</span>
                <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-bold">
                  <span className="px-1.5 py-0.5 bg-blue-50 text-blue-700 rounded border border-blue-200">VISA</span>
                  <span className="px-1.5 py-0.5 bg-red-50 text-red-700 rounded border border-red-200">Mastercard</span>
                  <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-700 rounded border border-emerald-200">RuPay</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Cardholder Name</label>
                <input
                  type="text"
                  value={cardDetails.name}
                  onChange={(e) => setCardDetails((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Name on card"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/80 text-xs font-medium text-gray-800 shadow-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Card Number</label>
                <input
                  type="text"
                  maxLength={19}
                  value={cardDetails.number}
                  onChange={(e) => {
                    const raw = e.target.value.replace(/\D/g, '');
                    const formatted = raw.replace(/(\d{4})/g, '$1 ').trim();
                    setCardDetails((prev) => ({ ...prev, number: formatted }));
                  }}
                  placeholder="4532 8901 2345 4242"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/80 text-xs font-medium text-gray-800 tracking-wider shadow-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Expiry Date</label>
                  <input
                    type="text"
                    maxLength={5}
                    value={cardDetails.expiry}
                    onChange={(e) => {
                      let val = e.target.value.replace(/\D/g, '');
                      if (val.length >= 3) {
                        val = `${val.slice(0, 2)}/${val.slice(2, 4)}`;
                      }
                      setCardDetails((prev) => ({ ...prev, expiry: val }));
                    }}
                    placeholder="MM/YY"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/80 text-xs font-medium text-gray-800 shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">CVV / CVC</label>
                  <input
                    type="password"
                    maxLength={4}
                    value={cardDetails.cvv}
                    onChange={(e) => setCardDetails((prev) => ({ ...prev, cvv: e.target.value }))}
                    placeholder="•••"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/80 text-xs font-medium text-gray-800 shadow-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* NET BANKING PANEL */}
          {paymentType === 'netbanking' && (
            <div className="p-3.5 bg-white/70 backdrop-blur-md rounded-2xl border border-gray-200/80 space-y-3">
              <span className="text-xs font-bold text-gray-700 block">Popular Banks</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {popularBanks.map((bank) => {
                  const active = selectedBank === bank;
                  return (
                    <button
                      key={bank}
                      type="button"
                      onClick={() => setSelectedBank(bank)}
                      className={`p-2.5 rounded-xl border text-xs font-bold text-left transition-all truncate ${
                        active
                          ? 'border-rose-500 bg-rose-50 text-rose-700 shadow-sm'
                          : 'border-gray-200 bg-white/80 text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      🏦 {bank}
                    </button>
                  );
                })}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Or Select Other Bank</label>
                <select
                  value={selectedBank}
                  onChange={(e) => setSelectedBank(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-rose-500 bg-white/80 text-xs font-medium text-gray-800 shadow-sm"
                >
                  {allBanks.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* WALLET PANEL */}
          {paymentType === 'wallet' && (
            <div className="p-3.5 bg-white/70 backdrop-blur-md rounded-2xl border border-gray-200/80 space-y-2">
              <span className="text-xs font-bold text-gray-700 block mb-1">Select Wallet / Pay Later</span>
              {walletsList.map((w) => {
                const active = selectedWallet === w.name;
                return (
                  <button
                    key={w.name}
                    type="button"
                    onClick={() => setSelectedWallet(w.name)}
                    className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                      active
                        ? 'border-rose-500 bg-rose-50 text-rose-700 shadow-sm'
                        : 'border-gray-200 bg-white/80 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold text-gray-900">{w.name}</p>
                      <p className="text-[10px] text-gray-500">{w.desc}</p>
                    </div>
                    {active && <CheckCircle2 className="w-4 h-4 text-rose-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
