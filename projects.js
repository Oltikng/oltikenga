// Edit this file to add projects, real repository URLs, demo URLs and evidence.
// Empty URLs are deliberately not rendered as clickable links.
window.PROJECTS = [
  {
    id: 'igyft', title: 'iGyft', category: 'Product development', status: 'In development', mark: 'IG', color: 'rose',
    summary: 'A mobile concept for personalized gift discovery and merchant visibility.',
    idea: 'Develop a mobile platform that helps customers discover suitable gifts while giving businesses a way to present their products.',
    problem: 'Gift discovery can involve comparing multiple shops with limited personalization. Small merchants may struggle to reach suitable customers. These are product hypotheses, not validated research findings.',
    audience: 'Gift shoppers, gift recipients and merchant account holders.',
    objectives: ['Simplify gift discovery through customer preferences.', 'Offer separate customer and merchant experiences.', 'Explore a sustainable merchant subscription model.'],
    analysis: 'The proposed business model combines free customer access with paid merchant subscriptions. Key workflows include account registration, merchant onboarding and preference-based discovery. Validate willingness to pay and recommendation relevance before expanding scope.',
    requirements: ['Separate customer and business registration flows.', 'Capture user preferences for personalized discovery.', 'Plan merchant product visibility and subscription handling.', 'Evaluate AI-assisted recommendations as a future capability.'],
    quality: ['Protect personal data and apply access controls.', 'Design clear mobile onboarding and accessible interactions.', 'Evaluate recommendation quality and operational costs.'],
    technical: 'React Native, Expo and Firebase are the selected development technologies. Recommendation and payment integrations are proposed capabilities, not claimed as completed.',
    role: 'Independent product development, user flow design, requirements definition and mobile application development.',
    outcomes: 'In development. Next steps include documenting actual implemented features, testing onboarding and validating business assumptions.',
    stack: ['React Native','Expo','Firebase','Requirements engineering'], demoUrl: '', repoUrl: '', docs: []
  },
  {
    id: 'financial-app', title: 'Financial App', category: 'Software & data', status: 'Development project', mark: 'FA', color: 'blue',
    summary: 'A personal finance application for organizing accounts, transactions and spending insights.',
    idea: 'Provide a central view of personal income, expenses and financial accounts.',
    problem: 'When financial records are scattered, users can struggle to understand their spending and compare balances.',
    audience: 'Individuals who want to track personal finances and manage several accounts or currencies.',
    objectives: ['Make income and expenses easier to review.', 'Provide account-based and monthly reporting.', 'Support informed spending decisions.'],
    analysis: 'Core workflows include creating accounts, recording transactions and reviewing reports. Separate currency totals avoid misleading aggregation unless an exchange-rate policy is defined.',
    requirements: ['User registration and authentication.', 'Account and transaction management.', 'Filtering by account, month, category and transaction type.', 'Currency-aware totals and visual reports.'],
    quality: ['Restrict records to their owners.', 'Validate currency and decimal amounts.', 'Present clear and consistent financial reports.'],
    technical: 'ASP.NET Core MVC, C#, SQL Server and ASP.NET Identity. Confirm the repository version and deployed features before publishing a demo.',
    role: 'Software development and database modeling; portfolio emphasis on financial workflows, requirements and reporting.',
    outcomes: 'Application development experience. Add verified screenshots, test cases and a sanitized demo when available.',
    stack: ['C#','ASP.NET Core MVC','SQL Server','Data visualization'], demoUrl: '', repoUrl: '', docs: []
  },
  {
    id: 'library-management', title: 'Library Management System', category: 'Software & data', status: 'Development project', mark: 'LM', color: 'sage',
    summary: 'A role-based library system for book discovery, reading lists and catalogue administration.',
    idea: 'Create a web application that supports library users and staff through a shared digital catalogue.',
    problem: 'Book discovery and catalogue administration need different access permissions and workflows.',
    audience: 'Guests, registered readers and library directors.',
    objectives: ['Simplify catalogue browsing.', 'Support personal reading lists.', 'Centralize authorized catalogue maintenance.'],
    analysis: 'Role-based access is a central business rule. Guests browse a limited selection, registered users maintain their own reading preferences, and library directors manage books and genres.',
    requirements: ['Authentication and role-based authorization.', 'Guest catalogue browsing with a defined limit.', 'Reading lists and reading status management.', 'Authorized book and genre administration.'],
    quality: ['Enforce permissions on the server.', 'Validate input and maintain database integrity.', 'Return clear errors without exposing sensitive details.'],
    technical: 'React, Node.js, Express, Sequelize and SQL Server. Confirm the deployed implementation and feature coverage against the repository.',
    role: 'Full-stack development, relational data modeling and definition of user roles and workflows.',
    outcomes: 'Development project. Add role-specific screenshots, workflow diagrams and a demo after reviewing the repository.',
    stack: ['React','Node.js','Express','Sequelize','SQL Server'], demoUrl: '', repoUrl: '', docs: []
  },
  {
    id: 'skateboard-verein', title: 'Rottaler Skateboard Verein', category: 'Client consulting', status: 'Client project', mark: 'RV', color: 'sand',
    summary: 'Website customization, membership workflows and digital solution evaluation for a local association.',
    idea: 'Support a local association with a website that meets its communication and membership needs.',
    problem: 'The organization needed a website adapted to its needs and guidance on digital options for financial and membership-related activities.',
    audience: 'Association leadership, existing members, prospective members and supporters.',
    objectives: ['Improve access to association information.', 'Make membership forms available online.', 'Evaluate suitable digital financial features.'],
    analysis: 'Clarified client needs and translated them into website requirements. Compared approaches for donations, product sales and membership subscriptions. Payment options were evaluated; implementation is not asserted.',
    requirements: ['Customize the website and navigation.', 'Provide interactive visual elements.', 'Integrate membership forms.', 'Evaluate financial feature alternatives.'],
    quality: ['Keep navigation straightforward.', 'Consider privacy requirements for membership forms.', 'Prefer maintainable solutions suited to the association.'],
    technical: 'Squarespace customization, interactive web components and membership form integration.',
    role: 'Freelance web developer and IT consultant; client requirements, implementation, and recommendations.',
    outcomes: 'Website customization and client consulting were performed. Quantified outcomes are not available. Share only client-authorized screenshots and documentation.',
    stack: ['Squarespace','Web development','Requirements analysis','Solution evaluation'], demoUrl: '', repoUrl: '', docs: []
  },
  {
    id: 'fall-detection', title: 'Fall Detection App', category: 'Digital health', status: 'Academic project', mark: 'FD', color: 'lavender',
    summary: 'An academic health technology project developed during an international summer school.',
    idea: 'Explore a software approach to detecting falls in a health-related application.',
    problem: 'Falls can create a need for timely detection and appropriate response. The exact academic project scope should be documented from the original project materials.',
    audience: 'Potential care recipients, caregivers and healthcare stakeholders; proposed audience for analysis.',
    objectives: ['Explore the application of software to a healthcare problem.', 'Document the technical solution and its intended use.'],
    analysis: 'A portfolio extension could model detection, notification and escalation workflows, and assess false alarms, privacy and limitations. These are suggested analyses, not claims about the original implementation.',
    requirements: ['Document the original detection workflow.', 'Define test scenarios and evaluation criteria.', 'Specify how potential alerts would be managed.'],
    quality: ['Evaluate false positives and false negatives.', 'Consider data privacy and safe handling of alerts.', 'Do not claim clinical validity without evidence.'],
    technical: 'Python, SQL and software documentation are listed for this academic project. Add verified implementation details from the original project.',
    role: 'Academic project participation during the Erasmus+ BIP summer school at Masaryk University.',
    outcomes: 'Academic project experience. No clinical performance or production deployment is claimed.',
    stack: ['Python','SQL','Digital health','Documentation'], demoUrl: '', repoUrl: '', docs: []
  }
];
