const fs = require('fs');
let f = fs.readFileSync('src/pages/StudentJobs.jsx', 'utf8');

// Patch Accept button
f = f.replace(
  `                            <button onClick={() => handleAccept(req.id)} className="flex-1 flex items-center justify-center py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-colors shadow-sm active:scale-[0.98]">
                               <CheckIcon /> Accept
                            </button>`,
  `                            <button
                              onClick={() => handleAccept(req.id)}
                              disabled={loadingId === req.id}
                              className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-colors shadow-sm active:scale-[0.98] disabled:opacity-70"
                            >
                              {loadingId === req.id ? (
                                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                              ) : <CheckIcon />}
                              {loadingId === req.id ? "Accepting..." : "Accept"}
                            </button>`
);

// Patch Mark Completed button
f = f.replace(
  `                            <button onClick={() => handleComplete(req.id)} className="w-full flex items-center justify-center py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-2xl transition-colors shadow-sm active:scale-[0.98]">
                               <CheckIcon /> Mark Completed
                            </button>`,
  `                            <button
                              onClick={() => handleComplete(req.id)}
                              disabled={loadingId === req.id}
                              className="w-full flex items-center justify-center gap-2 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-2xl transition-colors shadow-sm active:scale-[0.98] disabled:opacity-70"
                            >
                              {loadingId === req.id ? (
                                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                              ) : <CheckIcon />}
                              {loadingId === req.id ? "Processing..." : "Mark Completed"}
                            </button>`
);

fs.writeFileSync('src/pages/StudentJobs.jsx', f);
console.log('Patched StudentJobs.jsx successfully');
