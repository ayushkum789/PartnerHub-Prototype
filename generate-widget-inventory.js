import XLSX from 'xlsx';

// Dashboard Page Data
const dashboardData = [
  ['Widget Name', 'Content Type', 'Sample Data', 'Content Details'],
  ['Total Merchants', 'Numeric', '20', ''],
  ['Monthly Transactions', 'Numeric', '30', ''],
  ['Monthly Volume', 'Numeric', '$100,000', ''],
  ['Application Approval Rates', 'Numeric', '100%', ''],
  ['Merchants in First Transaction', 'Numeric', '40', ''],
  ['Contract Overview', 'Text', 'January 24, 2026, ISO, Revenue Share', 'Text: Last Updated date, Partner Type, Billing Model'],
  ['Maintenance', 'Text', 'System Downtime scheduled for Feb 15, 2026, 2:00 AM - 4:00 AM EST', 'Text: Alert message with date/time'],
  ['Submit New Merchant Application', 'Link', 'Start Merchant Onboarding button', 'Link: CTA button']
];

// Application Center Page Data
const applicationCenterData = [
  ['Widget Name', 'Content Type', 'Sample Data', 'Content Details'],
  ['Total Applications', 'Numeric', '5 (applications.length)', ''],
  ['Need Attention', 'Numeric', '5', ''],
  ['Approved', 'Numeric', '3', ''],
  ['In Review', 'Numeric', '2', ''],
  ['Application Status List', 'Mixed', 'APP-10452 (ABC Retail LLC, P-1234, ACH/RDC, In Review, 12 Jan 2026, 14 Jan 2026, Medium Risk, Underwriting)', 'Text: Application ID, Merchant Name, Partner Code, Salesforce Stage | Link: Each card is clickable'],
  ['Applications Needing Attention', 'Link', '5 Applications Needing Attention - Click to view filtered list', 'Link: Clickable card to filter view'],
  ['Attention Alert List', 'Mixed', 'APP-10447 (Sunrise Hospitality), APP-10433 (TravelNest Solutions)', 'Text: App ID, Merchant Name, Issue description | Link: Review button for each alert'],
  ['Submit Paper Application', 'Link', 'Open Under.io Partner Portal / Upload Scanned Documents', 'Link: Two CTA buttons'],
  ['Submit Required Documents', 'Mixed', 'Dropdown with 5 applications + upload area', 'Text: Instructions, file types | Link: Upload area, Submit button | Dropdown: Application selection']
];

// Onboarding Page Data
const onboardingData = [
  ['Widget Name', 'Content Type', 'Sample Data', 'Content Details'],
  ['Credential Requests', 'Mixed', '5 Pending Approval', 'Numeric: Badge count (5) | Text: Pending Approval | Link: View Requests button'],
  ['Partner Portal Onboarding Training', 'Mixed', 'v2.1 - Multiple training videos available', 'Text: Version number, description | Link: Watch Videos button'],
  ['Submit New Merchant Application', 'Link', 'Start merchant onboarding process', 'Link: Start Application button'],
  ['Integration & Compliance Best Practices', 'Link', 'Download comprehensive guide', 'Link: Download Guide button'],
  ['Prohibited & Restricted Products', 'Text', 'CBD Products (Restricted), Online Gambling (Prohibited), Alcohol Sales (Conditional)', 'Text: Product names and status labels'],
  ['Document Requirements', 'Text', 'Business Registration Certificate, Government ID Proof, Bank Verification Letter, Tax Registration Certificate', 'Text: Document names with PDF icons'],
  ['Industries & Verticals', 'Text', 'Retail, Hospitality, Healthcare, E-Commerce, Travel & Tourism', 'Text: Industry names with icons'],
  ['Partner Reporting Dashboard Training', 'Mixed', 'Feb 2026 Edition', 'Text: Title, subtitle/edition | Link: Access Training button'],
  ['Commission Reporting & Settlement Training', 'Mixed', 'Complete guide to commission structure and payments', 'Text: Title, description | Link: Access Training button'],
  ['Documents Configured', 'Mixed', 'Merchant Agreement Template, Risk Assessment Form, Compliance Declaration Form', 'Text: Document names | Link: Manage Documents button']
];

// Performance Page Data
const performanceData = [
  ['Widget Name', 'Content Type', 'Sample Data', 'Content Details'],
  ['Application Velocity', 'Mixed', '48 Applications Received This Month', 'Numeric: 48 | Text: Applications Received This Month | Link: Clickable card for detailed report'],
  ['Live Merchant Count', 'Mixed', '126 Active Merchants', 'Numeric: 126 | Text: Active Merchants | Link: Clickable card for detailed report'],
  ['Commission Forecast', 'Mixed', '$42,500 Estimated Commission', 'Numeric: $42,500 | Text: Estimated Commission (Quarterly Forecast) | Link: Clickable card for detailed report'],
  ['Dormant Merchants', 'Mixed', '18 Dormant Merchants', 'Numeric: 18 | Text: Dormant Merchants | Link: Clickable card for detailed report'],
  ['Dormancy Risk', 'Mixed', '12% Merchants at Dormancy Risk', 'Numeric: 12% | Text: Merchants at Dormancy Risk | Link: Clickable card for detailed report'],
  ['Application Approval Rates', 'Mixed', '82% Approval Rate', 'Numeric: 82% | Text: Approval Rate (Last 30 Days) | Link: Clickable card for detailed report'],
  ['Monthly Volumes', 'Mixed', '92,350 Transactions Generated', 'Numeric: 92,350 | Text: Transactions Generated (Current Month) | Link: Clickable card for detailed report'],
  ['Monthly Transaction Volumes', 'Mixed', '$3.8M Monthly Processing Volume', 'Numeric: $3.8M | Text: Monthly Processing Volume | Link: Clickable card for detailed report'],
  ['Agent Performance Score', 'Numeric', '8.7 out of 10', '']
];

// Sales Enablement Page Data
const salesEnablementData = [
  ['Widget Name', 'Content Type', 'Sample Data', 'Content Details'],
  ['ACH Processing Volume', 'Mixed', '$2.4M Total volume processed', 'Numeric: $2.4M | Text: Total volume processed'],
  ['Value-Added Services Revenue', 'Mixed', '$185,000 YTD Revenue', 'Numeric: $185,000 | Text: YTD Revenue'],
  ['Developer Documentation', 'Link', 'View ACH Integration Developer Docs', 'Link: View Documentation button with external link icon'],
  ['Hospitality Solutions', 'Link', 'Download Hospitality Solutions One-Pager', 'Link: Download PDF button'],
  ['ACH 101 Training', 'Link', 'Access ACH 101 Training Guide', 'Link: Access Guide button'],
  ['Campaign Templates', 'Link', 'Download Merchant Outreach Email Campaign Template', 'Link: Download Template button'],
  ['Pricing Calculator Tool', 'Mixed', 'Partner Types: Retail ISO, Embedded Partner, Biller, Payment Facilitator, Direct Agent; Volume Bands: Under $50K, $50K-$250K, $250K-$1M, $1M-$5M, Over $5M; Risk: Low/Medium/High; Products: ACH Only, ACH+Card, ACH+VAS, Full Suite', 'Text: Labels and descriptions | Dropdown: 4 selection fields | Link: Calculate Pricing button | Numeric Results: 0.55%-0.95% + $0.08-$0.30, Monthly: $0-$300, Setup: $0-$2000, Return: $3-$6']
];

// Summary Data
const summaryData = [
  ['Page', 'Total Widgets', 'Numeric Only', 'Text Only', 'Link Only', 'Mixed'],
  ['Dashboard', 8, 5, 2, 1, 0],
  ['Application Center', 9, 4, 0, 2, 3],
  ['Onboarding', 10, 0, 3, 2, 5],
  ['Performance', 9, 1, 0, 0, 8],
  ['Sales Enablement', 7, 0, 0, 4, 3],
  ['TOTAL', 43, 10, 5, 9, 19]
];

// Create workbook
const wb = XLSX.utils.book_new();

// Add Dashboard sheet
const wsDashboard = XLSX.utils.aoa_to_sheet(dashboardData);
wsDashboard['!cols'] = [
  { wch: 35 },
  { wch: 15 },
  { wch: 60 },
  { wch: 70 }
];
XLSX.utils.book_append_sheet(wb, wsDashboard, 'Dashboard');

// Add Application Center sheet
const wsAppCenter = XLSX.utils.aoa_to_sheet(applicationCenterData);
wsAppCenter['!cols'] = [
  { wch: 35 },
  { wch: 15 },
  { wch: 60 },
  { wch: 70 }
];
XLSX.utils.book_append_sheet(wb, wsAppCenter, 'Application Center');

// Add Onboarding sheet
const wsOnboarding = XLSX.utils.aoa_to_sheet(onboardingData);
wsOnboarding['!cols'] = [
  { wch: 35 },
  { wch: 15 },
  { wch: 60 },
  { wch: 70 }
];
XLSX.utils.book_append_sheet(wb, wsOnboarding, 'Onboarding');

// Add Performance sheet
const wsPerformance = XLSX.utils.aoa_to_sheet(performanceData);
wsPerformance['!cols'] = [
  { wch: 35 },
  { wch: 15 },
  { wch: 60 },
  { wch: 70 }
];
XLSX.utils.book_append_sheet(wb, wsPerformance, 'Performance');

// Add Sales Enablement sheet
const wsSales = XLSX.utils.aoa_to_sheet(salesEnablementData);
wsSales['!cols'] = [
  { wch: 35 },
  { wch: 15 },
  { wch: 60 },
  { wch: 70 }
];
XLSX.utils.book_append_sheet(wb, wsSales, 'Sales Enablement');

// Add Summary sheet
const wsSummary = XLSX.utils.aoa_to_sheet(summaryData);
wsSummary['!cols'] = [
  { wch: 25 },
  { wch: 15 },
  { wch: 15 },
  { wch: 15 },
  { wch: 15 },
  { wch: 15 }
];
XLSX.utils.book_append_sheet(wb, wsSummary, 'Summary');

// Write to file
XLSX.writeFile(wb, 'Widget_Inventory.xlsx');

console.log('✅ Excel file generated successfully: Widget_Inventory.xlsx');
