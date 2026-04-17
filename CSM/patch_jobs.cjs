const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'pages', 'StudentJobs.jsx');
let content = fs.readFileSync(filePath, 'utf8');

content = content.replace(
`                        {applyingId === job.id ? "Preparing Application..." : "Apply Now"}
                     </button>
                  </div>
               ))}
            </div>`,
`                        {applyingId === job.id ? "Preparing Application..." : "Apply Now"}
                     </button>
                  </div>
               ))
               )}
            </div>`
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully patched StudentJobs.jsx');
