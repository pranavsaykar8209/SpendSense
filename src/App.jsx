import React, { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { IndianRupee, Sparkles, Loader2, Tag, ReceiptText, AlignLeft } from 'lucide-react';

const CATEGORIES = ["Food", "Travel", "Bills", "Shopping", "Entertainment", "Other"];

const CATEGORY_COLORS = {
  Food: "bg-green-100 text-green-700 border-green-200",
  Travel: "bg-blue-100 text-blue-700 border-blue-200",
  Bills: "bg-yellow-100 text-yellow-700 border-yellow-200",
  Shopping: "bg-purple-100 text-purple-700 border-purple-200",
  Entertainment: "bg-pink-100 text-pink-700 border-pink-200",
  Other: "bg-gray-100 text-gray-700 border-gray-200"
};

const CATEGORY_ICONS = {
  Food: "🍔",
  Travel: "✈️",
  Bills: "🧾",
  Shopping: "🛍️",
  Entertainment: "🎬",
  Other: "📦"
};

// --- Helper Functions ---

// Extracts the first continuous sequence of digits (can include decimals)
function extractAmount(text) {
  const match = text.match(/(?:[₹$€£]\s*|\brs\.?\s*)?\d+(?:,\d+)*(?:\.\d+)?/i);
  if (!match) return null;
  
  const rawMatch = match[0];
  const amountStr = rawMatch.replace(/[^\d.]/g, '');
  const amount = parseFloat(amountStr);
  
  return { amount, rawMatch };
}

// Removes the extracted amount string from the text to leave description
function extractDescription(text, rawMatch) {
  if (!rawMatch) return text.trim();
  // We use replace with the exact amount matched to avoid replacing other numbers
  return text.replace(rawMatch, '').trim().replace(/\s{2,}/g, ' ');
}

// AI Function to categorize
async function getCategoryFromAI(description, categories) {
  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    throw new Error('Please set a valid VITE_GEMINI_API_KEY in your .env file.');
  }

  const genAI = new GoogleGenerativeAI(API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); // Using a fast model

  const prompt = `Classify this expense into one category from [${categories.join(", ")}].\nReturn only the category name.\nInput: ${description}`;

  const result = await model.generateContent(prompt);
  const response = result.response;
  let categoryName = response.text().trim().replace(/[^a-zA-Z]/g, '');

  // Case insensitive match to ensure it's in our allowed list
  const matchedCategory = categories.find(c => c.toLowerCase() === categoryName.toLowerCase());
  
  return matchedCategory || "Other";
}

function App() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleParse = async () => {
    if (!input.trim()) {
      setError('Please enter an expense to parse.');
      return;
    }
    setError('');
    setResult(null);
    setLoading(true);

    try {
      const extractedInfo = extractAmount(input);
      if (!extractedInfo) {
        throw new Error('Could not find an amount in the input text.');
      }
      
      const { amount, rawMatch } = extractedInfo;
      const description = extractDescription(input, rawMatch);
      if (!description) {
        throw new Error('Could not determine the description of the expense.');
      }

      // Call AI
      const category = await getCategoryFromAI(description, CATEGORIES);

      setResult({
        amount,
        description,
        category,
        type: 'Expense'
      });
    } catch (err) {
      setError(err.message || 'An unexpected error occurred while parsing.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] p-8 overflow-hidden transform transition-all border border-slate-100">
        
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 text-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-inner">
            <Sparkles size={24} />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">AI Expense Parser</h1>
          <p className="text-slate-500 mt-2 text-sm">Quickly log and categorize your daily expenses</p>
        </div>

        {/* Input Area */}
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="expense-input">
              What did you spend on?
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-purple-500 transition-colors">
                <ReceiptText size={18} />
              </div>
              <input
                id="expense-input"
                type="text"
                className="w-full pl-10 pr-4 py-3.5 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 focus:bg-white outline-none transition-all placeholder:text-slate-400 text-base"
                placeholder="e.g. Dominos pizza 450"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleParse();
                }}
              />
            </div>
            {error && (
              <p className="mt-2 text-sm text-red-500 flex items-center animate-fade-in">
                <span className="mr-1">⚠</span> {error}
              </p>
            )}
          </div>

          <button
            onClick={handleParse}
            disabled={loading}
            className="w-full relative group overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 font-semibold text-white shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed hover:-translate-y-0.5 active:translate-y-0 disabled:transform-none"
          >
            <div className="absolute inset-0 w-full h-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity disabled:hidden"></div>
            <div className="px-4 py-3.5 flex items-center justify-center gap-2 relative z-10">
              {loading ? (
                <>
                  <Loader2 className="animate-spin text-white" size={20} />
                  <span>Analyzing Context...</span>
                </>
              ) : (
                <>
                  <span>Parse Expense</span>
                  <Sparkles size={18} className="text-blue-100" />
                </>
              )}
            </div>
          </button>
        </div>

        {/* Output UI */}
        {result && (
          <div className="mt-8 pt-6 border-t border-slate-100 animate-fade-in">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              💸 Expense Details
            </h3>
            
            <div className="bg-slate-50/80 rounded-xl p-5 border border-slate-100/60 shadow-sm space-y-4">
              
              {/* Category */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-500 font-medium text-sm w-32 shrink-0">
                  <Tag size={16} />
                  <span>Category</span>
                </div>
                <div className="flex-1">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${CATEGORY_COLORS[result.category]}`}>
                    <span className="mr-1.5 text-base">{CATEGORY_ICONS[result.category]}</span>
                    {result.category}
                  </span>
                </div>
              </div>

              {/* Amount */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-500 font-medium text-sm w-32 shrink-0">
                  <IndianRupee size={16} />
                  <span>Amount</span>
                </div>
                <div className="flex-1 flex items-center text-2xl font-bold text-slate-800 tracking-tight">
                  <span className="text-slate-400 font-medium mr-0.5">₹</span>
                  {result.amount.toLocaleString('en-IN')}
                </div>
              </div>

              {/* Description */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2 text-slate-500 font-medium text-sm w-32 shrink-0 mt-0.5">
                  <AlignLeft size={16} />
                  <span>Description</span>
                </div>
                <div className="flex-1 text-slate-600 font-medium leading-relaxed">
                  {result.description}
                </div>
              </div>

              {/* Type */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2 text-slate-400 font-medium text-sm w-32 shrink-0">
                  <span className="w-4 flex justify-center text-xs">⚫</span>
                  <span>Type</span>
                </div>
                <div className="flex-1 text-sm text-slate-400 font-medium bg-white border border-slate-200 px-2.5 py-0.5 rounded-lg w-max">
                  {result.type}
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
