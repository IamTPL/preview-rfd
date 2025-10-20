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
      Childcare: true,
    },
    {
      name: 'Siti Hartati',
      Nationality: 'Indonesia',
      Age: 28,
      Experience: '3 years',
      Salary: 600,
      Childcare: true,
    },
    {
      name: 'Anisa Putri',
      Nationality: 'Indonesia',
      Age: 35,
      Experience: '7 years',
      Salary: 700,
      Childcare: true,
    },
    {
      name: 'Nguyen Thi Mai',
      Nationality: 'Vietnamese',
      Age: 30,
      Experience: '4 years',
      Salary: 620,
      Childcare: true,
    },
    {
      name: 'Lalisa Manoban',
      Nationality: 'Thai',
      Age: 26,
      Experience: '2 years',
      Salary: 580,
      Childcare: false,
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
let currentCandidateIndex = 0; // For mobile pagination (0 = first candidate)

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

    // Update sidebar for staff
    updateSidebarMenu('staff');
    navigateTo('process');
  } else {
    // Show sidebar for homeowner too
    document.getElementById('sidebar').classList.remove('hidden');
    document.getElementById('searchBox').classList.add('hidden');
    document.getElementById('portalTitle').classList.remove('hidden');
    document.getElementById('profileImage').src =
      'https://placehold.co/40x40/E2E8F0/4A5568?text=C';
    document.getElementById('profileName').textContent = 'Lê Thị Bích';
    document.getElementById('profileRole').textContent = 'Client';

    // Update sidebar for homeowner
    updateSidebarMenu('homeowner');
    navigateTo('candidate_comparison');
  }
}

function updateSidebarMenu(role) {
  const sidebar = document.querySelector('.sidebar-nav');

  if (role === 'staff') {
    sidebar.innerHTML = `
      <a href="#" class="nav-item active" data-page="process" onclick="navigateTo('process', event)">
        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
        </svg>
        <span>Process Management</span>
      </a>
      <a href="#" class="nav-item" data-page="clients" onclick="navigateTo('clients', event)">
        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
        </svg>
        <span>Client Management</span>
      </a>
      <a href="#" class="nav-item" data-page="maids" onclick="navigateTo('maids', event)">
        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
        </svg>
        <span>Maid Management</span>
      </a>
      <a href="#" class="nav-item" data-page="accounting" onclick="navigateTo('accounting', event)">
        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
        </svg>
        <span>Accounting</span>
      </a>
      <a href="#" class="nav-item" data-page="reports" onclick="navigateTo('reports', event)">
        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
        </svg>
        <span>Reporting</span>
      </a>
      <a href="#" class="nav-item" data-page="admin" onclick="navigateTo('admin', event)">
        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
        <span>Administration</span>
      </a>
    `;
  } else {
    sidebar.innerHTML = `
      <a href="#" class="nav-item" data-page="profile" onclick="navigateTo('profile', event)">
        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
        </svg>
        <span>My Profile</span>
      </a>
      <a href="#" class="nav-item active" data-page="candidate_comparison" onclick="navigateTo('candidate_comparison', event)">
        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
        </svg>
        <span>Candidate Comparison</span>
      </a>
    `;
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

// Sidebar toggle functionality for both desktop and mobile
function toggleMobileSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  const isMobile = window.innerWidth < 768;

  if (isMobile) {
    // Mobile behavior: slide in/out with overlay
    if (!overlay) {
      // Create overlay if it doesn't exist
      const overlayEl = document.createElement('div');
      overlayEl.className = 'sidebar-overlay';
      overlayEl.onclick = closeMobileSidebar;
      document.body.appendChild(overlayEl);
    }

    sidebar.classList.toggle('mobile-open');
    document.querySelector('.sidebar-overlay').classList.toggle('active');

    // Prevent body scroll when sidebar is open on mobile
    if (sidebar.classList.contains('mobile-open')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  } else {
    // Desktop behavior: collapse/expand sidebar
    sidebar.classList.toggle('collapsed');
  }
}

function closeMobileSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');

  if (sidebar) {
    sidebar.classList.remove('mobile-open');
  }
  if (overlay) {
    overlay.classList.remove('active');
  }
  document.body.style.overflow = '';
}

// Close mobile sidebar when navigation item is clicked
document.addEventListener('click', function (e) {
  if (
    e.target.classList.contains('nav-item') ||
    e.target.closest('.nav-item')
  ) {
    if (window.innerWidth < 768) {
      closeMobileSidebar();
    }
  }
});

// Handle window resize - close mobile sidebar if resizing to desktop
window.addEventListener('resize', function () {
  if (window.innerWidth >= 768) {
    closeMobileSidebar();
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
    case 'profile':
      showProfilePage();
      break;
    case 'candidate_comparison':
      showCandidateSelectionPage();
      break;
    default:
      if (currentUserRole === 'staff') {
        showProcessManagementPage();
      } else {
        showCandidateSelectionPage();
      }
  }
}

// Profile page for homeowner
function showProfilePage() {
  const content = document.getElementById('pageContent');
  content.innerHTML = `
    <h1 class="page-title">My Profile & Requirements</h1>
    <p class="page-subtitle">Please fill out the details below so we can find the most suitable helper for your family.</p>
    
    <div class="card profile-card">
      <h2 class="card-section-title">Family Information</h2>
      <div class="profile-form-grid">
        <div class="form-field">
          <label class="form-label">Residence Type</label>
          <select class="form-select">
            <option>HDB Flat</option>
            <option>Condominium</option>
            <option>Landed Property</option>
          </select>
        </div>
        <div class="form-field">
          <label class="form-label">Household Size</label>
          <input type="number" value="4" class="form-input" />
        </div>
        <div class="form-field form-field-full">
          <label class="form-label">Family Composition</label>
          <div class="checkbox-group">
            <label class="checkbox-label">
              <input type="checkbox" class="form-checkbox" />
              <span class="checkbox-text">Elderly</span>
            </label>
            <label class="checkbox-label">
              <input type="checkbox" checked class="form-checkbox" />
              <span class="checkbox-text">Children</span>
            </label>
          </div>
          <input type="text" placeholder="e.g., Two children, ages 2 and 5" class="form-input mt-3" />
        </div>
      </div>
    </div>
    
    <div class="card profile-card">
      <h2 class="card-section-title">Helper Requirements</h2>
      <div class="profile-form-grid">
        <div class="form-field">
          <label class="form-label">Preferred Nationality</label>
          <select class="form-select">
            <option>Philippines</option>
            <option>Indonesia</option>
            <option>Myanmar</option>
          </select>
        </div>
        <div class="form-field">
          <label class="form-label">Expected Salary (SGD)</label>
          <input type="number" value="600" class="form-input" />
        </div>
        <div class="form-field form-field-full">
          <label class="form-label">Primary Responsibilities</label>
          <input type="text" placeholder="e.g., Childcare, housekeeping, cooking" class="form-input" />
        </div>
        <div class="form-field form-field-full">
          <label class="form-label">Detailed Job Description</label>
          <div class="textarea-wrapper">
            <textarea id="jobDescription" placeholder="Click 'Auto-generate' or type your own description here..." rows="5" class="form-textarea"></textarea>
            <button type="button" onclick="autoGenerateDescription()" class="btn-auto-generate">
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
              <span>Auto-generate</span>
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <div class="profile-actions">
      <button onclick="navigateTo('candidate_comparison')" class="btn-blue btn-large">
        Save & Continue
        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
        </svg>
      </button>
    </div>
  `;
}

function autoGenerateDescription() {
  const textarea = document.getElementById('jobDescription');
  textarea.value =
    'We are a dynamic family in Singapore looking for a trustworthy helper to join our household. The main responsibilities include caring for our two young children (ages 2 and 5), ensuring their safety and well-being, and general housekeeping to maintain a clean and tidy living space. We prefer a candidate from the Philippines, with a proposed salary of around 600 SGD/month. If you are a responsible, child-loving individual, we would love to hear from you.';
}

// PAGE RENDERERS
function showProcessManagementPage() {
  const content = document.getElementById('pageContent');
  content.innerHTML = `
        <h1 class="page-title">Process Management</h1>
        
        <!-- Desktop Table View -->
        <div class="table-container desktop-table-view">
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
        
        <!-- Mobile Card View -->
        <div class="mobile-card-view">
            ${mockCases
              .map(
                (c) => `
                <div class="process-card" onclick="viewCaseDetail(${c.id})">
                    <div class="process-card-header">
                        <div class="process-card-client">
                            <svg class="process-card-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                            </svg>
                            <div>
                                <div class="process-card-title">${
                                  c.client
                                }</div>
                                <div class="process-card-subtitle">${
                                  c.candidate || 'No candidate yet'
                                }</div>
                            </div>
                        </div>
                        <span class="status-chip ${getStatusClass(c.status)}">${
                  c.status
                }</span>
                    </div>
                    <div class="process-card-body">
                        <div class="process-card-info">
                            <div class="process-card-label">
                                <svg class="info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                                </svg>
                                PIC
                            </div>
                            <div class="process-card-value">${c.pic}</div>
                        </div>
                        <div class="process-card-info">
                            <div class="process-card-label">
                                <svg class="info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                                </svg>
                                Inquiry Date
                            </div>
                            <div class="process-card-value">${
                              c.inquiryDate
                            }</div>
                        </div>
                    </div>
                    <div class="process-card-footer">
                        <svg class="chevron-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                        </svg>
                    </div>
                </div>
            `
              )
              .join('')}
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
        <div class="page-header-actions">
            <h1 class="page-title">Client Management</h1>
            <button class="btn-blue btn-add-mobile">
                <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
                <span class="btn-text">Add New Client</span>
            </button>
        </div>
        
        <!-- Desktop Table View -->
        <div class="table-container desktop-table-view">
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
        
        <!-- Mobile Card View -->
        <div class="mobile-card-view">
            ${mockClients
              .map(
                (c) => `
                <div class="client-card" onclick="viewClientDetail(${c.id})">
                    <div class="client-card-header">
                        <div class="client-card-main">
                            <div class="client-avatar">
                                ${c.name
                                  .split(' ')
                                  .map((n) => n[0])
                                  .slice(0, 2)
                                  .join('')}
                            </div>
                            <div class="client-card-info">
                                <div class="client-card-name">${c.name}</div>
                                <div class="client-card-contact">
                                    <svg class="contact-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                                    </svg>
                                    ${c.phone}
                                </div>
                            </div>
                        </div>
                        <div class="client-card-badge">
                            <div class="badge-number">${c.activeCases}</div>
                            <div class="badge-label">Active</div>
                        </div>
                    </div>
                    <div class="client-card-body">
                        <div class="client-card-row">
                            <div class="client-card-label">
                                <svg class="info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                </svg>
                                Email
                            </div>
                            <div class="client-card-value">${c.email}</div>
                        </div>
                        <div class="client-card-row">
                            <div class="client-card-label">
                                <svg class="info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                                </svg>
                                PIC
                            </div>
                            <div class="client-card-value">${c.pic}</div>
                        </div>
                    </div>
                    <div class="client-card-footer">
                        <div class="quick-actions">
                            <button class="quick-action-btn" onclick="event.stopPropagation(); alert('Call ${
                              c.name
                            }');">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                                </svg>
                            </button>
                            <button class="quick-action-btn" onclick="event.stopPropagation(); alert('Email ${
                              c.name
                            }');">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                </svg>
                            </button>
                        </div>
                        <svg class="chevron-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                        </svg>
                    </div>
                </div>
            `
              )
              .join('')}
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
        <div class="page-header-actions">
            <h1 class="page-title">Maid Management</h1>
            <button class="btn-blue btn-add-mobile">
                <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
                <span class="btn-text">Add New Maid</span>
            </button>
        </div>
        
        <!-- Desktop Table View -->
        <div class="table-container desktop-table-view">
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
        
        <!-- Mobile Card View -->
        <div class="mobile-card-view">
            ${mockMaids
              .map(
                (m) => `
                <div class="maid-card" onclick="viewMaidDetail(${m.id})">
                    <div class="maid-card-header">
                        <div class="maid-card-main">
                            <div class="maid-profile-photo">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                                </svg>
                            </div>
                            <div class="maid-card-info">
                                <div class="maid-card-name">${m.name}</div>
                                <div class="maid-card-meta">
                                    <span class="maid-flag">🌏</span>
                                    <span>${m.nationality}</span>
                                    <span class="maid-separator">•</span>
                                    <span>${m.age} years</span>
                                </div>
                            </div>
                        </div>
                        <span class="status-chip ${getStatusClass(m.status)}">${
                  m.status
                }</span>
                    </div>
                    <div class="maid-card-body">
                        <div class="maid-card-row">
                            <div class="maid-card-label">
                                <svg class="info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                </svg>
                                Experience
                            </div>
                            <div class="maid-card-value">${
                              mockMaidDetails[m.id]?.experience || 'N/A'
                            }</div>
                        </div>
                        <div class="maid-card-row">
                            <div class="maid-card-label">
                                <svg class="info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                                </svg>
                                PIC
                            </div>
                            <div class="maid-card-value">${m.pic}</div>
                        </div>
                    </div>
                    <div class="maid-card-footer">
                        <div class="maid-skills">
                            ${(
                              mockMaidDetails[m.id]?.skills ||
                              'General housekeeping'
                            )
                              .split(',')
                              .slice(0, 2)
                              .map(
                                (skill) =>
                                  `<span class="skill-tag">${skill.trim()}</span>`
                              )
                              .join('')}
                        </div>
                        <svg class="chevron-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                        </svg>
                    </div>
                </div>
            `
              )
              .join('')}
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
        <!-- Desktop Table View -->
        <div class="table-container desktop-table-view">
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
                            <td class="font-bold">${inv.id}</td>
                            <td>${inv.client}</td>
                            <td>${formatCurrency(inv.amount)}</td>
                            <td><span class="status-chip ${getStatusClass(
                              inv.status
                            )}">${inv.status}</span></td>
                            <td>${inv.issueDate}</td>
                            <td>${inv.dueDate}</td>
                            <td>
                                <button class="link-btn">View</button>
                                <button class="link-btn" style="margin-left: 0.5rem; color: #6b7280;">Download</button>
                            </td>
                        </tr>
                    `
                      )
                      .join('')}
                </tbody>
            </table>
        </div>
        
        <!-- Mobile Card View -->
        <div class="mobile-card-view">
            ${mockInvoices
              .map(
                (inv) => `
                <div class="invoice-card">
                    <div class="invoice-card-header">
                        <div class="invoice-card-main">
                            <div class="invoice-icon">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                                </svg>
                            </div>
                            <div class="invoice-card-info">
                                <div class="invoice-card-number">${inv.id}</div>
                                <div class="invoice-card-client">${
                                  inv.client
                                }</div>
                            </div>
                        </div>
                        <span class="status-chip ${getStatusClass(
                          inv.status
                        )}">${inv.status}</span>
                    </div>
                    <div class="invoice-card-body">
                        <div class="invoice-amount">
                            <div class="invoice-amount-label">Amount</div>
                            <div class="invoice-amount-value">${formatCurrency(
                              inv.amount
                            )}</div>
                        </div>
                        <div class="invoice-dates">
                            <div class="invoice-date-item">
                                <svg class="info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                                </svg>
                                <div>
                                    <div class="invoice-date-label">Issued</div>
                                    <div class="invoice-date-value">${
                                      inv.issueDate
                                    }</div>
                                </div>
                            </div>
                            <div class="invoice-date-item">
                                <svg class="info-icon ${
                                  inv.status === 'Overdue' ? 'text-red' : ''
                                }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                </svg>
                                <div>
                                    <div class="invoice-date-label">Due</div>
                                    <div class="invoice-date-value ${
                                      inv.status === 'Overdue' ? 'text-red' : ''
                                    }">${inv.dueDate}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="invoice-card-footer">
                        <button class="invoice-action-btn" onclick="alert('View Invoice ${
                          inv.id
                        }')">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                            </svg>
                            View
                        </button>
                        <button class="invoice-action-btn" onclick="alert('Download Invoice ${
                          inv.id
                        }')">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                            </svg>
                            Download
                        </button>
                        ${
                          inv.status === 'Pending' || inv.status === 'Overdue'
                            ? `
                        <button class="invoice-action-btn invoice-pay-btn" onclick="alert('Process payment for ${inv.id}')">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
                            </svg>
                            Pay Now
                        </button>
                        `
                            : ''
                        }
                    </div>
                </div>
            `
              )
              .join('')}
        </div>
    `;
}

function renderServicesTab() {
  return `
        <!-- Desktop Table View -->
        <div class="table-container desktop-table-view">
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

        <!-- Mobile Card View -->
        <div class="mobile-card-view" style="display: none;">
            <div class="page-header-actions">
                <button class="btn-blue btn-add-mobile">
                    <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                    </svg>
                    Add New Service
                </button>
            </div>

            ${mockServices
              .map(
                (svc) => `
                <div class="service-card">
                    <div class="service-card-header">
                        <div class="service-card-main">
                            <div class="service-icon">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                                </svg>
                            </div>
                            <div class="service-card-info">
                                <div class="service-card-name">${svc.name}</div>
                                <div class="service-card-price">$${svc.price.toFixed(
                                  2
                                )} SGD</div>
                            </div>
                        </div>
                    </div>
                    <div class="service-card-body">
                        <div class="service-card-description">${
                          svc.description
                        }</div>
                    </div>
                    <div class="service-card-footer">
                        <button class="service-action-btn">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                            </svg>
                            Edit Service
                        </button>
                    </div>
                </div>
            `
              )
              .join('')}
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
    if ((tab === 'users' && i === 0) || (tab === 'templates' && i === 1)) {
      el.classList.add('active');
    }
  });

  const content = document.getElementById('adminTabContent');
  if (tab === 'users') content.innerHTML = renderUsersTab();
  else if (tab === 'templates') content.innerHTML = renderTemplatesTab();
}

function renderUsersTab() {
  return `
        <!-- Desktop Table View -->
        <div class="table-container desktop-table-view">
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
        
        <!-- Mobile Card View -->
        <div class="mobile-card-view">
            <div class="mb-4">
                <button class="btn-blue" style="width: 100%;">
                    <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
                    Add New User
                </button>
            </div>
            ${mockUsers
              .map(
                (user) => `
                <div class="user-card">
                    <div class="user-card-header">
                        <div class="user-card-main">
                            <div class="user-avatar">
                                ${user.name
                                  .split(' ')
                                  .map((n) => n[0])
                                  .slice(0, 2)
                                  .join('')}
                            </div>
                            <div class="user-card-info">
                                <div class="user-card-name">${user.name}</div>
                                <div class="user-card-email">${user.email}</div>
                            </div>
                        </div>
                        <span class="status-chip ${getStatusClass(
                          user.status
                        )}">${user.status}</span>
                    </div>
                    <div class="user-card-body">
                        <div class="user-card-row">
                            <div class="user-card-label">
                                <svg class="info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                                </svg>
                                Role
                            </div>
                            <div class="user-card-value">
                                <span class="role-badge role-${user.role.toLowerCase()}">${
                  user.role
                }</span>
                            </div>
                        </div>
                    </div>
                    <div class="user-card-footer">
                        <button class="user-action-btn" onclick="alert('Edit user: ${
                          user.name
                        }')">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                            </svg>
                            Edit
                        </button>
                        <button class="user-action-btn" onclick="alert('Reset password for: ${
                          user.name
                        }')">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>
                            </svg>
                            Reset Password
                        </button>
                    </div>
                </div>
            `
              )
              .join('')}
        </div>
    `;
}

function renderTemplatesTab() {
  return `
        <!-- Desktop Table View -->
        <div class="table-container desktop-table-view">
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

        <!-- Mobile Card View -->
        <div class="mobile-card-view" style="display: none;">
            <div class="page-header-actions">
                <button class="btn-blue btn-add-mobile">
                    <svg class="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                    </svg>
                    Upload Template
                </button>
            </div>

            ${mockTemplates
              .map(
                (template) => `
                <div class="template-card">
                    <div class="template-card-header">
                        <div class="template-card-main">
                            <div class="template-icon">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                                </svg>
                            </div>
                            <div class="template-card-info">
                                <div class="template-card-name">${template.name}</div>
                                <div class="template-card-meta">
                                    <span class="template-type-badge">${template.type}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="template-card-body">
                        <div class="template-card-row">
                            <div class="template-card-label">
                                <svg class="contact-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                </svg>
                                Last Updated
                            </div>
                            <div class="template-card-value">${template.lastUpdated}</div>
                        </div>
                    </div>
                    <div class="template-card-footer">
                        <button class="template-action-btn">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                            </svg>
                            Download
                        </button>
                        <button class="template-action-btn template-delete-btn">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                            </svg>
                            Delete
                        </button>
                    </div>
                </div>
            `
              )
              .join('')}
        </div>
    `;
}

function showCandidateSelectionPage() {
  currentCandidateIndex = 0; // Reset to first candidate
  renderCandidateComparison();
}

function renderCandidateComparison() {
  const { requirements, candidates } = mockCandidateComparison;
  const criteria = Object.keys(requirements);
  const totalCandidates = candidates.length;
  const currentCandidate =
    currentCandidateIndex >= 0 ? candidates[currentCandidateIndex] : null;

  const content = document.getElementById('pageContent');
  content.innerHTML = `
        <h1 class="page-title">Candidate Comparison</h1>
        <p class="text-gray mb-6">Our system has found the best matches for you. Please compare and select your preferred candidates for an interview.</p>
        
        <!-- Mobile Pagination Controls -->
        <div class="candidate-pagination-mobile">
            <button 
                class="btn-white pagination-btn" 
                onclick="previousCandidate()" 
                ${currentCandidateIndex === 0 ? 'disabled' : ''}
            >
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                </svg>
                Prev
            </button>
            <div class="pagination-info">
                <span class="pagination-current">${
                  currentCandidateIndex < 0
                    ? 'Requirements'
                    : currentCandidate.name
                }</span>
                <span class="pagination-count">${
                  currentCandidateIndex + 1
                } / ${totalCandidates}</span>
            </div>
            <button 
                class="btn-white pagination-btn" 
                onclick="nextCandidate()" 
                ${
                  currentCandidateIndex === totalCandidates - 1
                    ? 'disabled'
                    : ''
                }
            >
                Next
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
            </button>
        </div>
        
        <div class="comparison-container">
            <table class="comparison-table">
                <thead>
                    <tr class="desktop-header">
                        <th>Criteria</th>
                        <th>Your Requirements</th>
                        ${candidates.map((c) => `<th>${c.name}</th>`).join('')}
                    </tr>
                    <tr class="mobile-header">
                        <th>Criteria (Requirement)</th>
                        <th>${
                          currentCandidateIndex < 0
                            ? 'Your Info'
                            : currentCandidate.name
                        }</th>
                    </tr>
                </thead>
                <tbody>
                    ${criteria
                      .map((key) => {
                        const req = requirements[key];
                        const currentVal =
                          currentCandidateIndex < 0
                            ? req
                            : currentCandidate[key];
                        let cellClass = '';

                        if (currentCandidateIndex >= 0) {
                          // Check for salary match
                          if (key === 'Salary') {
                            const reqSalary = parseInt(
                              String(req).replace('~ ', '')
                            );
                            cellClass =
                              parseInt(currentVal) <= reqSalary + 50
                                ? 'comparison-cell-match'
                                : 'comparison-cell-nomatch';
                          }
                          // Check for exact match
                          else if (
                            req === currentVal ||
                            String(req) === String(currentVal)
                          ) {
                            cellClass = 'comparison-cell-match';
                          }
                        }

                        const displayVal =
                          key === 'Childcare' && currentVal === true
                            ? 'Experienced'
                            : currentVal;

                        return `
                            <tr>
                                <td class="desktop-only">${key}</td>
                                <td class="mobile-only"><strong>${key}</strong> <span class="requirement-hint">(${req})</span></td>
                                <td class="desktop-only">${req}</td>
                                ${candidates
                                  .map((c) => {
                                    const val = c[key];
                                    let desktopCellClass = '';

                                    if (key === 'Salary') {
                                      const reqSalary = parseInt(
                                        String(req).replace('~ ', '')
                                      );
                                      desktopCellClass =
                                        parseInt(val) <= reqSalary + 50
                                          ? 'comparison-cell-match'
                                          : 'comparison-cell-nomatch';
                                    } else if (
                                      req === val ||
                                      String(req) === String(val)
                                    ) {
                                      desktopCellClass =
                                        'comparison-cell-match';
                                    }

                                    const desktopDisplayVal =
                                      key === 'Childcare' && val
                                        ? 'Experienced'
                                        : val;

                                    return `<td class="desktop-only ${desktopCellClass}">${desktopDisplayVal}</td>`;
                                  })
                                  .join('')}
                                <td class="mobile-only ${cellClass}">${displayVal}</td>
                            </tr>
                        `;
                      })
                      .join('')}
                    <tr class="action-row">
                        <td class="desktop-only">Action</td>
                        <td class="mobile-only"><strong>Action</strong></td>
                        <td class="desktop-only"></td>
                        ${candidates
                          .map(
                            (c) => `
                            <td class="desktop-only">
                                <button class="btn-blue" onclick="selectCandidate('${
                                  c.name
                                }')">
                                    Select ${c.name.split(' ')[0]}
                                </button>
                            </td>
                        `
                          )
                          .join('')}
                        <td class="mobile-only">
                            ${
                              currentCandidateIndex >= 0
                                ? `
                                <button class="btn-blue w-full" onclick="selectCandidate('${
                                  currentCandidate.name
                                }')">
                                    Select ${
                                      currentCandidate.name.split(' ')[0]
                                    }
                                </button>
                            `
                                : '<span class="text-gray text-sm">→ Swipe to compare</span>'
                            }
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <!-- Mobile candidate indicator dots -->
        <div class="candidate-dots-mobile">
            ${candidates
              .map(
                (c, i) => `
                <div class="dot ${
                  currentCandidateIndex === i ? 'active' : ''
                }" onclick="goToCandidate(${i})" title="${c.name}"></div>
            `
              )
              .join('')}
        </div>
    `;
}

function previousCandidate() {
  if (currentCandidateIndex > 0) {
    currentCandidateIndex--;
    renderCandidateComparison();
  }
}

function nextCandidate() {
  const totalCandidates = mockCandidateComparison.candidates.length;
  if (currentCandidateIndex < totalCandidates - 1) {
    currentCandidateIndex++;
    renderCandidateComparison();
  }
}

function goToCandidate(index) {
  currentCandidateIndex = index;
  renderCandidateComparison();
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
