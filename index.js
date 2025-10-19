// MOCK DATA
const mockCases = [
  {
    id: 1,
    client: 'Trần Văn An',
    candidate: 'Maria Dela Cruz',
    status: 'Pending Payment',
    pic: 'Linh (Sales)',
    inquiryDate: '2025-10-15',
  },
  {
    id: 2,
    client: 'Lê Thị Bích',
    candidate: 'Siti Hartati',
    status: 'Interview',
    pic: 'Huy (Admin)',
    inquiryDate: '2025-10-14',
  },
  {
    id: 3,
    client: 'Phạm Gia Hân',
    candidate: 'Yuli Astuti',
    status: 'MOM Submitted',
    pic: 'Linh (Sales)',
    inquiryDate: '2025-10-12',
  },
  {
    id: 4,
    client: 'David Wilson',
    candidate: 'Anisa Putri',
    status: 'Pending Documents',
    pic: 'Huy (Admin)',
    inquiryDate: '2025-10-11',
  },
];

const mockClients = [
  {
    id: 101,
    name: 'Trần Văn An',
    phone: '+65 9123 4567',
    email: 'an.tran@example.com',
    activeCases: 1,
    pic: 'Linh (Sales)',
  },
  {
    id: 102,
    name: 'Lê Thị Bích',
    phone: '+65 9876 5432',
    email: 'bich.le@example.com',
    activeCases: 1,
    pic: 'Huy (Admin)',
  },
  {
    id: 103,
    name: 'Phạm Gia Hân',
    phone: '+65 9234 5678',
    email: 'han.pham@example.com',
    activeCases: 1,
    pic: 'Linh (Sales)',
  },
];

const mockMaids = [
  {
    id: 201,
    name: 'Maria Dela Cruz',
    nationality: 'Philippines',
    age: 32,
    status: 'Active',
    pic: 'Linh (Sales)',
  },
  {
    id: 202,
    name: 'Siti Hartati',
    nationality: 'Indonesia',
    age: 28,
    status: 'Active',
    pic: 'Huy (Admin)',
  },
  {
    id: 203,
    name: 'Yuli Astuti',
    nationality: 'Indonesia',
    age: 29,
    status: 'In Process',
    pic: 'Linh (Sales)',
  },
];

const mockClientDetails = {
  101: {
    name: 'Trần Văn An',
    phone: '+65 9123 4567',
    email: 'an.tran@example.com',
    address: '123 Orchard Road, #10-11, Singapore 238823',
    pic: 'Linh (Sales)',
    cases: [mockCases[0]],
  },
};

const mockMaidDetails = {
  201: {
    name: 'Maria Dela Cruz',
    nationality: 'Philippines',
    age: 32,
    status: 'Active',
    pic: 'Linh (Sales)',
    experience: '5 years',
    skills: 'Childcare, Cooking, Elderly Care',
    salary: 'SGD 650',
    caseHistory: [mockCases[0]],
  },
};

const mockInvoices = [
  {
    id: 'INV-2025-001',
    client: 'Trần Văn An',
    caseId: 1,
    amount: 2500,
    status: 'Paid',
    issueDate: '2025-10-16',
    dueDate: '2025-10-23',
  },
  {
    id: 'INV-2025-002',
    client: 'Lê Thị Bích',
    caseId: 2,
    amount: 2800,
    status: 'Pending',
    issueDate: '2025-10-17',
    dueDate: '2025-10-24',
  },
  {
    id: 'INV-2025-003',
    client: 'Phạm Gia Hân',
    caseId: 3,
    amount: 2500,
    status: 'Paid',
    issueDate: '2025-10-13',
    dueDate: '2025-10-20',
  },
  {
    id: 'INV-2025-004',
    client: 'David Wilson',
    caseId: 4,
    amount: 3000,
    status: 'Overdue',
    issueDate: '2025-10-01',
    dueDate: '2025-10-08',
  },
];

const mockServices = [
  {
    id: 'SVC-01',
    name: 'Philippines Maid Placement Package',
    price: 2500.0,
    description: 'Includes agency fee, work permit application, and insurance.',
  },
  {
    id: 'SVC-02',
    name: 'Indonesia Maid Placement Package',
    price: 2800.0,
    description: 'Includes agency fee, work permit application, and insurance.',
  },
  {
    id: 'SVC-03',
    name: 'Work Permit Renewal',
    price: 500.0,
    description: 'Service fee for renewing an existing work permit.',
  },
];

const mockCaseDetails = {
  1: {
    client: 'Trần Văn An',
    candidate: 'Maria Dela Cruz',
    status: 'Pending Payment',
    timeline: [
      { name: 'Inquiry Received', completed: true },
      { name: 'Candidate Selected', completed: true },
      { name: 'Interview Scheduled', completed: true },
      { name: 'Payment Request Sent', completed: true },
      { name: 'Pending Payment', completed: false },
      { name: 'Submit to MOM', completed: false },
      { name: 'Handover', completed: false },
    ],
    documents: [
      { name: 'IPA (Employer)', status: 'Verified', action: 'Uploaded' },
      { name: 'Insurance Form', status: 'Pending Upload', action: 'Upload' },
      { name: 'Passport (Helper)', status: 'Uploaded', action: 'Verify' },
    ],
  },
  2: {
    client: 'Lê Thị Bích',
    candidate: 'Siti Hartati',
    status: 'Interview',
    timeline: [
      { name: 'Inquiry Received', completed: true },
      { name: 'Candidate Selected', completed: true },
      { name: 'Interview Scheduled', completed: false },
      { name: 'Payment Request Sent', completed: false },
      { name: 'Pending Payment', completed: false },
      { name: 'Submit to MOM', completed: false },
      { name: 'Handover', completed: false },
    ],
    documents: [],
  },
};

const mockCandidateComparison = {
  requirements: {
    Nationality: 'Philippines',
    Age: '25 - 35',
    Experience: '> 3 years',
    Salary: '~ 600',
    Childcare: 'Yes',
  },
  candidates: [
    {
      name: 'Maria Dela Cruz',
      Nationality: 'Philippines',
      Age: 32,
      Experience: '5 years',
      Salary: 650,
      Childcare: 'Experienced',
    },
    {
      name: 'Siti Hartati',
      Nationality: 'Indonesia',
      Age: 28,
      Experience: '3 years',
      Salary: 600,
      Childcare: 'Experienced',
    },
  ],
};

const mockReportData = {
  kpis: {
    totalCases: 24,
    successRate: '87.5%',
    avgClosingTime: '12 days',
    submissionInterviewRatio: '2.5 : 1',
    firstListSuccessRate: '65%',
  },
  caseStatusData: [
    { name: 'Inquiry', value: 5 },
    { name: 'Matching', value: 8 },
    { name: 'Interview', value: 6 },
    { name: 'Docs', value: 3 },
    { name: 'Completed', value: 2 },
  ],
  picPerformance: [
    { name: 'Linh (Sales)', value: 15 },
    { name: 'Huy (Admin)', value: 9 },
    { name: 'Jane Doe', value: 5 },
  ],
};

const mockUsers = [
  {
    id: 1,
    name: 'Henry Lee',
    email: 'henry.lee@example.com',
    role: 'Admin',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Linh (Sales)',
    email: 'linh.sales@example.com',
    role: 'Manager',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Huy (Admin)',
    email: 'huy.admin@example.com',
    role: 'Staff',
    status: 'Active',
  },
  {
    id: 4,
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    role: 'Staff',
    status: 'Inactive',
  },
];

const mockTemplates = [
  {
    id: 'TPL-01',
    name: 'Insurance Form v2.1',
    type: 'PDF',
    lastUpdated: '2025-10-10',
  },
  {
    id: 'TPL-02',
    name: 'MOM Declaration Form',
    type: 'DOCX',
    lastUpdated: '2025-09-28',
  },
  {
    id: 'TPL-03',
    name: 'Service Agreement',
    type: 'PDF',
    lastUpdated: '2025-10-15',
  },
];

// STATE
let currentUserRole = null;
let currentPage = 'process';
let selectedCaseId = null;
let selectedClientId = null;
let selectedMaidId = null;
let draftEmail = '';

// UTILITY FUNCTIONS
function getStatusClass(status) {
  const statusMap = {
    'Pending Payment': 'status-pending-payment',
    'Pending Documents': 'status-pending-documents',
    'MOM Submitted': 'status-mom-submitted',
    Interview: 'status-interview',
    Active: 'status-active',
    'In Process': 'status-in-process',
    Paid: 'status-paid',
    Pending: 'status-pending',
    Overdue: 'status-overdue',
    Inactive: 'status-inactive',
  };
  return statusMap[status] || 'status-inactive';
}

function formatCurrency(amount) {
  return `$ ${amount.toFixed(2)}`;
}

// LOGIN FUNCTIONS
function login(role) {
  currentUserRole = role;
  document.getElementById('loginPage').classList.add('hidden');
  document.getElementById('mainApp').classList.remove('hidden');

  if (role === 'staff') {
    document.getElementById('sidebar').classList.remove('hidden');
    document.getElementById('searchBox').classList.remove('hidden');
    document.getElementById('portalTitle').classList.add('hidden');
    document.getElementById('profileImage').src =
      'https://placehold.co/40x40/E2E8F0/4A5568?text=S';
    document.getElementById('profileName').textContent = 'Henry Lee';
    document.getElementById('profileRole').textContent = 'Admin';
    navigateTo('process');
  } else {
    document.getElementById('sidebar').classList.add('hidden');
    document.getElementById('searchBox').classList.add('hidden');
    document.getElementById('portalTitle').classList.remove('hidden');
    document.getElementById('profileImage').src =
      'https://placehold.co/40x40/E2E8F0/4A5568?text=C';
    document.getElementById('profileName').textContent = 'Lê Thị Bích';
    document.getElementById('profileRole').textContent = 'Client';
    showCandidateSelectionPage();
  }
}

function logout() {
  location.reload();
}

function toggleProfileDropdown() {
  const menu = document.getElementById('profileMenu');
  menu.classList.toggle('hidden');
}

// Close dropdown when clicking outside
document.addEventListener('click', function (e) {
  const profileDropdown = document.querySelector('.profile-dropdown');
  if (profileDropdown && !profileDropdown.contains(e.target)) {
    document.getElementById('profileMenu').classList.add('hidden');
  }
});

// NAVIGATION
function navigateTo(page, event) {
  if (event) {
    event.preventDefault();
  }

  currentPage = page;
  selectedCaseId = null;
  selectedClientId = null;
  selectedMaidId = null;

  // Update active nav item
  document.querySelectorAll('.nav-item').forEach((item) => {
    item.classList.remove('active');
    if (item.dataset.page === page) {
      item.classList.add('active');
    }
  });

  // Show appropriate page
  switch (page) {
    case 'process':
      showProcessManagementPage();
      break;
    case 'clients':
      showClientManagementPage();
      break;
    case 'maids':
      showMaidManagementPage();
      break;
    case 'accounting':
      showAccountingPage();
      break;
    case 'reports':
      showReportingPage();
      break;
    case 'admin':
      showAdministrationPage();
      break;
  }
}

// PAGE RENDERERS
function showProcessManagementPage() {
  const content = document.getElementById('pageContent');
  content.innerHTML = `
        <h1 class="page-title">Process Management</h1>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Client</th>
                        <th>Candidate</th>
                        <th>Status</th>
                        <th>PIC</th>
                        <th>Inquiry Date</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${mockCases
                      .map(
                        (c) => `
                        <tr>
                            <td>${c.client}</td>
                            <td>${c.candidate || 'N/A'}</td>
                            <td><span class="status-chip ${getStatusClass(
                              c.status
                            )}">${c.status}</span></td>
                            <td>${c.pic}</td>
                            <td>${c.inquiryDate}</td>
                            <td><button class="link-btn" onclick="viewCaseDetail(${
                              c.id
                            })">View Details</button></td>
                        </tr>
                    `
                      )
                      .join('')}
                </tbody>
            </table>
        </div>
    `;
}

function viewCaseDetail(caseId) {
  selectedCaseId = caseId;
  const details = mockCaseDetails[caseId];
  if (!details) {
    alert('Case not found');
    return;
  }

  const currentStepIndex = details.timeline.findIndex(
    (step) => !step.completed
  );

  const content = document.getElementById('pageContent');
  content.innerHTML = `
        <div class="flex justify-between items-center mb-6">
            <h1 class="page-title">Case Details #${caseId}</h1>
            <button class="btn-white" onclick="navigateTo('process')">
                <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
                Back to List
            </button>
        </div>
        <p class="text-gray mb-6">Client: <strong>${
          details.client
        }</strong> | Candidate: <strong>${
    details.candidate || 'N/A'
  }</strong></p>
        
        <div class="grid grid-cols-3" style="grid-template-columns: 2fr 1fr;">
            <div>
                <div class="card">
                    <h2 class="font-bold mb-4" style="font-size: 1.25rem;">Case Timeline</h2>
                    <div class="timeline">
                        ${details.timeline
                          .map((step, i) => {
                            const isCompleted = step.completed;
                            const isCurrent = i === currentStepIndex;
                            let iconClass = 'pending';
                            let textClass = 'pending';
                            if (isCompleted) {
                              iconClass = 'completed';
                              textClass = 'completed';
                            }
                            if (isCurrent) {
                              iconClass = 'current';
                              textClass = 'current';
                            }

                            return `
                                <div class="timeline-item">
                                    <div class="timeline-icon ${iconClass}">
                                        ${
                                          isCompleted
                                            ? '<svg class="icon" style="color: white;" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>'
                                            : isCurrent
                                            ? '<div style="width: 0.75rem; height: 0.75rem; background: white; border-radius: 50%;"></div>'
                                            : ''
                                        }
                                    </div>
                                    <span class="timeline-text ${textClass}">${
                              step.name
                            }</span>
                                </div>
                            `;
                          })
                          .join('')}
                    </div>
                </div>
                
                ${
                  details.documents.length > 0
                    ? `
                <div class="card mt-4">
                    <h2 class="font-bold mb-4" style="font-size: 1.25rem;">Document Management</h2>
                    ${details.documents
                      .map(
                        (doc) => `
                        <div class="document-item">
                            <p class="document-name">${doc.name}</p>
                            <div>
                                <span class="status-chip ${
                                  doc.status === 'Verified'
                                    ? 'status-paid'
                                    : 'status-pending'
                                }" style="margin-right: 1rem;">${
                          doc.status
                        }</span>
                                <button class="link-btn">${doc.action}</button>
                            </div>
                        </div>
                    `
                      )
                      .join('')}
                </div>
                `
                    : ''
                }
            </div>
            
            <div>
                <div class="card">
                    <h2 class="font-bold mb-4" style="font-size: 1.25rem;">Your Tasks</h2>
                    <button class="btn-blue w-full mb-4 text-center">Send Payment Request</button>
                    
                    <div style="padding-top: 1rem; border-top: 1px solid #e5e7eb;">
                        <h4 class="font-bold text-gray" style="font-size: 0.875rem;">Compose Update Email</h4>
                        <p class="text-sm text-gray mb-2" style="margin-top: 0.25rem;">Use Gemini AI to generate a client update email.</p>
                        <button class="btn-purple w-full" onclick="generateEmailDraft(${caseId})">✨ Quick Draft</button>
                        <textarea id="emailDraft" class="email-draft" style="${
                          draftEmail ? '' : 'display: none;'
                        }">${draftEmail}</textarea>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function generateEmailDraft(caseId) {
  const details = mockCaseDetails[caseId];
  const clientName = details.client.split(' ').slice(-1).join(' ');
  const currentStatus = details.status;
  const nextStep =
    details.timeline.find((step) => !step.completed)?.name || 'Finalization';

  draftEmail = `Dear Mr./Ms. ${clientName},

This is an update from 1-Alliance Maids regarding your application for the helper, ${details.candidate}.

The current status of the case is: "${currentStatus}". The next step will be: "${nextStep}".

We will keep you informed of any new developments. Thank you.

Best regards,
1-Alliance Maids`;

  document.getElementById('emailDraft').style.display = 'block';
  document.getElementById('emailDraft').value = draftEmail;
}

function showClientManagementPage() {
  const content = document.getElementById('pageContent');
  content.innerHTML = `
        <div class="flex justify-between items-center mb-6">
            <h1 class="page-title">Client Management</h1>
            <button class="btn-blue">
                <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
                Add New Client
            </button>
        </div>
        
        <div class="table-container">
            <div class="table-header">
                <div class="flex justify-between items-center">
                    <div class="search-box" style="width: 33.333%;">
                        <svg class="search-icon" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd"/></svg>
                        <input type="text" placeholder="Search by name, email, phone...">
                    </div>
                    <div class="flex gap-4">
                        <button class="btn-white">
                            <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
                            Filters
                        </button>
                        <button class="btn-white">Export CSV</button>
                    </div>
                </div>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Contact</th>
                        <th>Active Cases</th>
                        <th>PIC</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${mockClients
                      .map(
                        (c) => `
                        <tr>
                            <td class="font-bold">${c.name}</td>
                            <td>
                                <div>${c.phone}</div>
                                <div class="text-sm text-gray">${c.email}</div>
                            </td>
                            <td style="text-align: center;">${c.activeCases}</td>
                            <td>${c.pic}</td>
                            <td>
                                <button class="link-btn" onclick="viewClientDetail(${c.id})">Details</button>
                                <button class="link-btn" style="margin-left: 0.5rem; color: #6b7280;">Edit</button>
                            </td>
                        </tr>
                    `
                      )
                      .join('')}
                </tbody>
            </table>
        </div>
    `;
}

function viewClientDetail(clientId) {
  selectedClientId = clientId;
  const details = mockClientDetails[clientId];
  if (!details) {
    alert('Client not found');
    return;
  }

  const content = document.getElementById('pageContent');
  content.innerHTML = `
        <div class="mb-6">
            <button class="link-btn mb-2" onclick="navigateTo('clients')">
                <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="display: inline; margin-right: 0.5rem;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
                Back to Client List
            </button>
            <div class="flex justify-between items-center">
                <h1 class="page-title">${details.name}</h1>
                <button class="btn-blue">Edit Client</button>
            </div>
        </div>
        
        <div class="grid grid-cols-3" style="grid-template-columns: 1fr 2fr;">
            <div>
                <div class="card">
                    <h2 class="font-bold mb-4" style="font-size: 1.25rem;">Contact Information</h2>
                    <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                        <p><strong style="display: inline-block; width: 5rem;">Phone:</strong> ${
                          details.phone
                        }</p>
                        <p><strong style="display: inline-block; width: 5rem;">Email:</strong> ${
                          details.email
                        }</p>
                        <p><strong style="display: inline-block; width: 5rem;">Address:</strong> ${
                          details.address
                        }</p>
                        <p><strong style="display: inline-block; width: 5rem;">PIC:</strong> ${
                          details.pic
                        }</p>
                    </div>
                </div>
            </div>
            
            <div>
                <div class="card">
                    <h2 class="font-bold mb-4" style="font-size: 1.25rem;">Active Cases</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>Case ID</th>
                                <th>Candidate</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${details.cases
                              .map(
                                (c) => `
                                <tr>
                                    <td>#${c.id}</td>
                                    <td>${c.candidate}</td>
                                    <td><span class="status-chip ${getStatusClass(
                                      c.status
                                    )}">${c.status}</span></td>
                                </tr>
                            `
                              )
                              .join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function showMaidManagementPage() {
  const content = document.getElementById('pageContent');
  content.innerHTML = `
        <div class="flex justify-between items-center mb-6">
            <h1 class="page-title">Maid Management</h1>
            <button class="btn-blue">
                <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
                Add New Maid
            </button>
        </div>
        
        <div class="table-container">
            <div class="table-header">
                <div class="flex justify-between items-center">
                    <div class="search-box" style="width: 33.333%;">
                        <svg class="search-icon" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd"/></svg>
                        <input type="text" placeholder="Search by name, nationality...">
                    </div>
                    <div class="flex gap-4">
                        <button class="btn-white">
                            <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
                            Filters
                        </button>
                        <button class="btn-white">Export CSV</button>
                    </div>
                </div>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Nationality</th>
                        <th>Age</th>
                        <th>Status</th>
                        <th>PIC</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${mockMaids
                      .map(
                        (m) => `
                        <tr>
                            <td class="font-bold">${m.name}</td>
                            <td>${m.nationality}</td>
                            <td>${m.age}</td>
                            <td><span class="status-chip ${getStatusClass(
                              m.status
                            )}">${m.status}</span></td>
                            <td>${m.pic}</td>
                            <td>
                                <button class="link-btn" onclick="viewMaidDetail(${
                                  m.id
                                })">Details</button>
                                <button class="link-btn" style="margin-left: 0.5rem; color: #6b7280;">Edit</button>
                            </td>
                        </tr>
                    `
                      )
                      .join('')}
                </tbody>
            </table>
        </div>
    `;
}

function viewMaidDetail(maidId) {
  selectedMaidId = maidId;
  const details = mockMaidDetails[maidId];
  if (!details) {
    alert('Maid not found');
    return;
  }

  const content = document.getElementById('pageContent');
  content.innerHTML = `
        <div class="mb-6">
            <button class="link-btn mb-2" onclick="navigateTo('maids')">
                <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="display: inline; margin-right: 0.5rem;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
                Back to Maid List
            </button>
            <div class="flex justify-between items-center">
                <h1 class="page-title">${details.name}</h1>
                <button class="btn-blue">Edit Maid</button>
            </div>
        </div>
        
        <div class="grid grid-cols-3" style="grid-template-columns: 1fr 2fr;">
            <div>
                <div class="card">
                    <h2 class="font-bold mb-4" style="font-size: 1.25rem;">Bio-data</h2>
                    <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                        <p><strong style="display: inline-block; width: 6rem;">Nationality:</strong> ${
                          details.nationality
                        }</p>
                        <p><strong style="display: inline-block; width: 6rem;">Age:</strong> ${
                          details.age
                        }</p>
                        <p><strong style="display: inline-block; width: 6rem;">Experience:</strong> ${
                          details.experience
                        }</p>
                        <p><strong style="display: inline-block; width: 6rem;">Skills:</strong> ${
                          details.skills
                        }</p>
                        <p><strong style="display: inline-block; width: 6rem;">Salary:</strong> ${
                          details.salary
                        }</p>
                        <p><strong style="display: inline-block; width: 6rem;">Status:</strong> <span class="status-chip ${getStatusClass(
                          details.status
                        )}">${details.status}</span></p>
                        <p><strong style="display: inline-block; width: 6rem;">PIC:</strong> ${
                          details.pic
                        }</p>
                    </div>
                </div>
            </div>
            
            <div>
                <div class="card">
                    <h2 class="font-bold mb-4" style="font-size: 1.25rem;">Case History</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>Case ID</th>
                                <th>Client</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${details.caseHistory
                              .map(
                                (c) => `
                                <tr>
                                    <td>#${c.id}</td>
                                    <td>${c.client}</td>
                                    <td><span class="status-chip ${getStatusClass(
                                      c.status
                                    )}">${c.status}</span></td>
                                </tr>
                            `
                              )
                              .join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function showAccountingPage() {
  const content = document.getElementById('pageContent');
  content.innerHTML = `
        <h1 class="page-title">Accounting Management</h1>
        
        <div class="tabs">
            <div class="tab active" onclick="showAccountingTab('invoices')">Invoices & Payments</div>
            <div class="tab" onclick="showAccountingTab('services')">Pricing & Services</div>
        </div>
        
        <div id="accountingTabContent">
            ${renderInvoicesTab()}
        </div>
    `;
}

function showAccountingTab(tab) {
  // Update active tab
  document.querySelectorAll('.tabs .tab').forEach((el, i) => {
    el.classList.remove('active');
    if ((tab === 'invoices' && i === 0) || (tab === 'services' && i === 1)) {
      el.classList.add('active');
    }
  });

  const content = document.getElementById('accountingTabContent');
  content.innerHTML =
    tab === 'invoices' ? renderInvoicesTab() : renderServicesTab();
}

function renderInvoicesTab() {
  return `
        <div class="table-container">
            <div class="table-header">
                <div class="flex justify-between items-center">
                    <div class="search-box" style="width: 33.333%;">
                        <svg class="search-icon" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd"/></svg>
                        <input type="text" placeholder="Search by invoice #, client name...">
                    </div>
                    <div class="flex gap-4">
                        <button class="btn-white">
                            <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
                            Filters
                        </button>
                        <button class="btn-blue">
                            <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
                            Create Invoice
                        </button>
                    </div>
                </div>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Invoice #</th>
                        <th>Client</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Issue Date</th>
                        <th>Due Date</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${mockInvoices
                      .map(
                        (inv) => `
                        <tr>
                            <td class="font-bold" style="color: #2563eb;">${
                              inv.id
                            }</td>
                            <td>${inv.client}</td>
                            <td>${formatCurrency(inv.amount)}</td>
                            <td><span class="status-chip ${getStatusClass(
                              inv.status
                            )}">${inv.status}</span></td>
                            <td>${inv.issueDate}</td>
                            <td>${inv.dueDate}</td>
                            <td>
                                <button class="link-btn">View</button>
                                <button class="link-btn" style="margin-left: 0.5rem; color: #6b7280;">Edit</button>
                            </td>
                        </tr>
                    `
                      )
                      .join('')}
                </tbody>
            </table>
        </div>
    `;
}

function renderServicesTab() {
  return `
        <div class="table-container">
            <div class="p-4 flex justify-end">
                <button class="btn-blue">
                    <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
                    Add New Service
                </button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Service Name</th>
                        <th>Price (SGD)</th>
                        <th>Description</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${mockServices
                      .map(
                        (svc) => `
                        <tr>
                            <td class="font-bold">${svc.name}</td>
                            <td>${svc.price.toFixed(2)}</td>
                            <td class="text-sm text-gray">${
                              svc.description
                            }</td>
                            <td>
                                <button class="link-btn" style="color: #6b7280;">Edit</button>
                            </td>
                        </tr>
                    `
                      )
                      .join('')}
                </tbody>
            </table>
        </div>
    `;
}

function showReportingPage() {
  const { kpis, caseStatusData, picPerformance } = mockReportData;
  const maxCaseValue = Math.max(...caseStatusData.map((i) => i.value));
  const maxPicValue = Math.max(...picPerformance.map((i) => i.value));

  const content = document.getElementById('pageContent');
  content.innerHTML = `
        <div class="flex justify-between items-center mb-6">
            <h1 class="page-title">Reporting & Analytics</h1>
            <div class="flex gap-4">
                <select class="btn-white" style="padding: 0.5rem 1rem;">
                    <option>This Month</option>
                    <option>Last Month</option>
                    <option>This Year</option>
                </select>
                <button class="btn-white">Export</button>
            </div>
        </div>
        
        <div class="grid grid-cols-3 mb-6">
            <div class="kpi-card">
                <h3 class="kpi-label">Total Active Cases</h3>
                <p class="kpi-value kpi-value-blue">${kpis.totalCases}</p>
            </div>
            <div class="kpi-card">
                <h3 class="kpi-label">Success Rate</h3>
                <p class="kpi-value kpi-value-green">${kpis.successRate}</p>
            </div>
            <div class="kpi-card">
                <h3 class="kpi-label">Avg. Closing Time</h3>
                <p class="kpi-value kpi-value-gray">${kpis.avgClosingTime}</p>
            </div>
        </div>
        
        <div class="grid grid-cols-2 mb-6">
            <div class="kpi-card">
                <h3 class="kpi-label">Submission-to-Interview Ratio</h3>
                <p class="kpi-value kpi-value-gray">${
                  kpis.submissionInterviewRatio
                }</p>
            </div>
            <div class="kpi-card">
                <h3 class="kpi-label">First-List Success Rate</h3>
                <p class="kpi-value kpi-value-gray">${
                  kpis.firstListSuccessRate
                }</p>
            </div>
        </div>
        
        <div class="grid grid-cols-2">
            <div class="card">
                <h2 class="font-bold mb-4" style="font-size: 1.25rem;">Case Status Funnel</h2>
                <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                    ${caseStatusData
                      .map(
                        (item) => `
                        <div>
                            <div class="chart-bar">
                                <span class="chart-label">${item.name}</span>
                                <span class="chart-value">${item.value}</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${
                                  (item.value / maxCaseValue) * 100
                                }%;"></div>
                            </div>
                        </div>
                    `
                      )
                      .join('')}
                </div>
            </div>
            
            <div class="card">
                <h2 class="font-bold mb-4" style="font-size: 1.25rem;">PIC Performance (# Cases)</h2>
                <div style="display: flex; flex-direction: column; gap: 1rem;">
                    ${picPerformance
                      .map(
                        (item) => `
                        <div>
                            <div class="chart-bar">
                                <span class="chart-label">${item.name}</span>
                                <span class="chart-value">${item.value}</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill progress-fill-green" style="width: ${
                                  (item.value / maxPicValue) * 100
                                }%;"></div>
                            </div>
                        </div>
                    `
                      )
                      .join('')}
                </div>
            </div>
        </div>
    `;
}

function showAdministrationPage() {
  const content = document.getElementById('pageContent');
  content.innerHTML = `
        <h1 class="page-title">Administration</h1>
        
        <div class="tabs">
            <div class="tab active" onclick="showAdminTab('users')">User Management</div>
            <div class="tab" onclick="showAdminTab('templates')">Template Management</div>
            <div class="tab" onclick="showAdminTab('logs')">System Logs</div>
        </div>
        
        <div id="adminTabContent">
            ${renderUsersTab()}
        </div>
    `;
}

function showAdminTab(tab) {
  // Update active tab
  document.querySelectorAll('.tabs .tab').forEach((el, i) => {
    el.classList.remove('active');
    if (
      (tab === 'users' && i === 0) ||
      (tab === 'templates' && i === 1) ||
      (tab === 'logs' && i === 2)
    ) {
      el.classList.add('active');
    }
  });

  const content = document.getElementById('adminTabContent');
  if (tab === 'users') content.innerHTML = renderUsersTab();
  else if (tab === 'templates') content.innerHTML = renderTemplatesTab();
  else content.innerHTML = renderLogsTab();
}

function renderUsersTab() {
  return `
        <div class="table-container">
            <div class="p-4 flex justify-end">
                <button class="btn-blue">
                    <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
                    Add New User
                </button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${mockUsers
                      .map(
                        (user) => `
                        <tr>
                            <td class="font-bold">${user.name}</td>
                            <td class="text-gray">${user.email}</td>
                            <td>${user.role}</td>
                            <td><span class="status-chip ${getStatusClass(
                              user.status
                            )}">${user.status}</span></td>
                            <td>
                                <button class="link-btn">Edit</button>
                            </td>
                        </tr>
                    `
                      )
                      .join('')}
                </tbody>
            </table>
        </div>
    `;
}

function renderTemplatesTab() {
  return `
        <div class="table-container">
            <div class="p-4 flex justify-end">
                <button class="btn-blue">
                    <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
                    Upload Template
                </button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Template Name</th>
                        <th>Type</th>
                        <th>Last Updated</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${mockTemplates
                      .map(
                        (template) => `
                        <tr>
                            <td class="font-bold">${template.name}</td>
                            <td>${template.type}</td>
                            <td class="text-gray">${template.lastUpdated}</td>
                            <td>
                                <button class="link-btn">Download</button>
                                <button class="link-btn" style="margin-left: 0.5rem; color: #ef4444;">Delete</button>
                            </td>
                        </tr>
                    `
                      )
                      .join('')}
                </tbody>
            </table>
        </div>
    `;
}

function renderLogsTab() {
  return `
        <div class="card">
            <p>System Logs placeholder. This would show a filterable list of all important actions taken in the system.</p>
        </div>
    `;
}

function showCandidateSelectionPage() {
  const { requirements, candidates } = mockCandidateComparison;
  const criteria = Object.keys(requirements);

  const content = document.getElementById('pageContent');
  content.innerHTML = `
        <h1 class="page-title">Candidate Comparison</h1>
        <p class="text-gray mb-6">Please compare the matched candidates against your requirements in detail.</p>
        
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Criteria</th>
                        <th>Your Requirements</th>
                        ${candidates.map((c) => `<th>${c.name}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    ${criteria
                      .map(
                        (key) => `
                        <tr>
                            <td class="font-bold">${key}</td>
                            <td>${requirements[key]}</td>
                            ${candidates
                              .map((c) => {
                                const req = requirements[key];
                                const val = c[key];
                                let cellClass = '';

                                if (
                                  typeof req === 'string' &&
                                  req.startsWith('~')
                                ) {
                                  cellClass =
                                    parseInt(val) <=
                                    parseInt(req.replace('~ ', '')) + 50
                                      ? 'comparison-cell-match'
                                      : 'comparison-cell-nomatch';
                                } else if (req === val) {
                                  cellClass = 'comparison-cell-match';
                                }

                                return `<td class="${cellClass}">${val}</td>`;
                              })
                              .join('')}
                        </tr>
                    `
                      )
                      .join('')}
                    <tr>
                        <td class="font-bold">Action</td>
                        <td></td>
                        ${candidates
                          .map(
                            (c) => `
                            <td>
                                <button class="btn-blue w-full" onclick="selectCandidate('${
                                  c.name
                                }')">
                                    Select ${c.name.split(' ')[0]}
                                </button>
                            </td>
                        `
                          )
                          .join('')}
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function selectCandidate(name) {
  alert(`${name} has been selected! The agency has been notified.`);
  location.reload();
}

// Initialize app on load
document.addEventListener('DOMContentLoaded', function () {
  // App is ready
  console.log('1-Alliance Maids Management System loaded');
});
