export type DashboardNavId =
  | 'overview'
  | 'tasks'
  | 'projects'
  | 'files'
  | 'activity'
  | 'notifications';

export interface DashboardNavItem {
  id: DashboardNavId;
  label: string;
  count?: string;
}

export type TaskStatus = 'To Do' | 'In Progress' | 'In Review' | 'Completed';

export type TaskStatusFilterId =
  | 'all'
  | 'to-do'
  | 'in-progress'
  | 'in-review'
  | 'completed';

export interface TaskFilterItem {
  id: TaskStatusFilterId;
  label: string;
  status?: TaskStatus;
}

export type StudioProductivityProjectId =
  | 'website-redesign'
  | 'mobile-application'
  | 'brand-identity';

export interface ProductivityTaskItem {
  id: string;
  title: string;
  description: string;
  assignee: string;
  assigneeInitials: string;
  assigneeRole: string;
  projectId: StudioProductivityProjectId;
  projectName: string;
  priority: 'High' | 'Medium' | 'Standard';
  dueDate: string;
  status: TaskStatus;
  recentUpdate: string;
  updateTime: string;
  linkedFile: string;
}

export interface ProjectMilestone {
  id: string;
  title: string;
  window: string;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  detail: string;
}

export interface ProductivityProjectItem {
  id: StudioProductivityProjectId;
  title: string;
  description: string;
  team: string;
  channel: string;
  statusLabel: string;
  progressPercent: number;
  illustrativeLabel: string;
  nextDeadline: string;
  participants: readonly {
    initials: string;
    name: string;
    role: string;
  }[];
  taskSummary: {
    toDo: number;
    inProgress: number;
    inReview: number;
    completed: number;
  };
  milestones: readonly ProjectMilestone[];
  recentUpdates: readonly {
    author: string;
    initials: string;
    time: string;
    note: string;
  }[];
}

export type FileFolderId =
  | 'all'
  | 'brand-assets'
  | 'design-resources'
  | 'project-documents'
  | 'shared-presentations';

export interface FileFolderItem {
  id: FileFolderId;
  name: string;
  description: string;
  fileCount: number;
}

export type FileKind = 'pdf' | 'fig' | 'docx' | 'svg';

export interface SharedFileItem {
  id: string;
  name: string;
  typeLabel: string;
  kind: FileKind;
  size: string;
  owner: string;
  ownerInitials: string;
  projectId: StudioProductivityProjectId;
  projectName: string;
  folderId: Exclude<FileFolderId, 'all'>;
  folderName: string;
  updated: string;
  summary: string;
}

export type NotificationCategory =
  | 'Task assignment'
  | 'Project update'
  | 'Team mention'
  | 'New shared file'
  | 'Meeting update';

export interface ProductivityNotificationItem {
  id: string;
  category: NotificationCategory;
  message: string;
  context: string;
  actor: string;
  actorInitials: string;
  timestamp: string;
  initiallyRead: boolean;
}

export type WorkflowStageId =
  | 'discussion'
  | 'project'
  | 'tasks'
  | 'files'
  | 'updates';

export interface WorkflowStageItem {
  id: WorkflowStageId;
  step: string;
  title: string;
  summary: string;
  pillarLabel: string;
  artifactEyebrow: string;
  artifactTitle: string;
  artifactMeta: string;
  artifactBody: string;
  linkedReferences: readonly string[];
}

export const productivityIntro = {
  eyebrow: '04 / Productivity',
  title: 'Everything moving. Everyone aligned.',
  description:
    'Keep projects organized, work accessible, and important updates within reach through one connected productivity experience.',
  asideNote:
    'Planned FOSTER desktop workflows unite tasks, project timelines, shared files, and quiet notifications inside the same workspace as team conversations.',
} as const;

export const studioProductivityWorkspace = {
  name: 'Northstar Studio',
  initials: 'NS',
  descriptor: 'Product & Brand Organization',
  welcomeTitle: 'Today in Northstar Studio',
  welcomeSubtitle:
    'Review active priorities, project momentum, shared documents, and studio updates across your connected teams.',
} as const;

export const dashboardNavItems: readonly DashboardNavItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'tasks', label: 'My Tasks', count: '6' },
  { id: 'projects', label: 'Projects', count: '3' },
  { id: 'files', label: 'Files', count: '8' },
  { id: 'activity', label: 'Activity' },
  { id: 'notifications', label: 'Notifications' },
];

export const taskStatusFilters: readonly TaskFilterItem[] = [
  { id: 'all', label: 'All Tasks' },
  { id: 'to-do', label: 'To Do', status: 'To Do' },
  { id: 'in-progress', label: 'In Progress', status: 'In Progress' },
  { id: 'in-review', label: 'In Review', status: 'In Review' },
  { id: 'completed', label: 'Completed', status: 'Completed' },
];

export const productivityTasks: readonly ProductivityTaskItem[] = [
  {
    id: 'finalize-homepage-design',
    title: 'Finalize homepage design',
    description:
      'Complete spacing review across editorial headlines and confirm responsive section transitions with Engineering before frontend freeze.',
    assignee: 'Olivia Brooks',
    assigneeInitials: 'OB',
    assigneeRole: 'Lead Product Designer',
    projectId: 'website-redesign',
    projectName: 'Website Redesign',
    priority: 'High',
    dueDate: 'Due Oct 24',
    status: 'In Progress',
    recentUpdate:
      'Updated Homepage-Design.fig with monochrome contrast checks across all desktop breakpoints.',
    updateTime: '22m ago',
    linkedFile: 'Homepage-Design.fig',
  },
  {
    id: 'review-mobile-navigation',
    title: 'Review mobile navigation',
    description:
      'Audit overlay drawer focus locking, touch targets at 375px, and route transition behavior inside the mobile application prototype.',
    assignee: 'Marcus Chen',
    assigneeInitials: 'MC',
    assigneeRole: 'Principal Engineer',
    projectId: 'mobile-application',
    projectName: 'Mobile Application',
    priority: 'High',
    dueDate: 'Due Oct 25',
    status: 'In Review',
    recentUpdate:
      'Shared recorded verification walkthrough in #mobile-navigation for final design sign-off.',
    updateTime: '1h ago',
    linkedFile: 'Product-Roadmap.pdf',
  },
  {
    id: 'prepare-development-handoff',
    title: 'Prepare development handoff',
    description:
      'Package semantic typography tokens, grid specifications, and interactive component states into the shared handoff brief.',
    assignee: 'Ethan Sato',
    assigneeInitials: 'ES',
    assigneeRole: 'Design Systems Architect',
    projectId: 'website-redesign',
    projectName: 'Website Redesign',
    priority: 'Medium',
    dueDate: 'Due Oct 28',
    status: 'To Do',
    recentUpdate:
      'Linked Project-Overview.docx and component token matrix inside Website Redesign workspace.',
    updateTime: '3h ago',
    linkedFile: 'Project-Overview.docx',
  },
  {
    id: 'complete-responsive-testing',
    title: 'Complete responsive testing',
    description:
      'Verify zero horizontal overflow, legible typography scaling, and keyboard focus visibility from 375px mobile to 1920px displays.',
    assignee: 'Elena Vance',
    assigneeInitials: 'EV',
    assigneeRole: 'Frontend Lead',
    projectId: 'website-redesign',
    projectName: 'Website Redesign',
    priority: 'High',
    dueDate: 'Completed Oct 22',
    status: 'Completed',
    recentUpdate:
      'Signed off on responsive verification checklist with zero layout overflow warnings.',
    updateTime: 'Yesterday',
    linkedFile: 'Development-Handoff-Notes.docx',
  },
  {
    id: 'refine-notification-hierarchy',
    title: 'Refine notification hierarchy',
    description:
      'Align mobile inbox grouping rules so direct mentions and task assignments remain scannable without creating alert fatigue.',
    assignee: 'Nadia Patel',
    assigneeInitials: 'NP',
    assigneeRole: 'Product Strategist',
    projectId: 'mobile-application',
    projectName: 'Mobile Application',
    priority: 'Standard',
    dueDate: 'Due Oct 30',
    status: 'To Do',
    recentUpdate:
      'Captured stakeholder feedback following Wednesday Product Planning meeting.',
    updateTime: 'Yesterday',
    linkedFile: 'Northstar-Q4-Briefing.pdf',
  },
  {
    id: 'approve-brand-typography-sheet',
    title: 'Approve brand typography sheet',
    description:
      'Publish the final Poppins weight pairings and clear-space monogram specifications into shared brand documentation.',
    assignee: 'Sora Takahashi',
    assigneeInitials: 'ST',
    assigneeRole: 'Brand Systems Designer',
    projectId: 'brand-identity',
    projectName: 'Brand Identity',
    priority: 'Medium',
    dueDate: 'Completed Oct 20',
    status: 'Completed',
    recentUpdate:
      'Published Brand-Guidelines.pdf v2.4 across Brand Assets for studio teams.',
    updateTime: '2d ago',
    linkedFile: 'Brand-Guidelines.pdf',
  },
];

export const productivityProjects: readonly ProductivityProjectItem[] = [
  {
    id: 'website-redesign',
    title: 'Website Redesign',
    description:
      'Editorial marketing website showcasing FOSTER communication, collaboration, meetings, and productivity workflows across one unified desktop narrative.',
    team: 'Product Design',
    channel: '#website-redesign',
    statusLabel: 'Active Milestone',
    progressPercent: 68,
    illustrativeLabel: 'Illustrative sample progress: 68%',
    nextDeadline: 'Oct 28 · Development Handoff',
    participants: [
      { initials: 'OB', name: 'Olivia Brooks', role: 'Lead Product Designer' },
      { initials: 'ES', name: 'Ethan Sato', role: 'Design Systems Architect' },
      { initials: 'EV', name: 'Elena Vance', role: 'Frontend Lead' },
      { initials: 'NP', name: 'Nadia Patel', role: 'Product Strategist' },
    ],
    taskSummary: {
      toDo: 1,
      inProgress: 2,
      inReview: 1,
      completed: 4,
    },
    milestones: [
      {
        id: 'm1',
        title: 'Typography & Monochrome Foundation',
        window: 'Completed Oct 18',
        status: 'Completed',
        detail: 'Official Poppins hierarchy and FOSTER surface tokens finalized.',
      },
      {
        id: 'm2',
        title: 'Homepage & Interactive Showcases',
        window: 'Active · Due Oct 24',
        status: 'In Progress',
        detail: 'Completing editorial section cadence and responsive previews.',
      },
      {
        id: 'm3',
        title: 'Engineering Handoff Package',
        window: 'Upcoming · Due Oct 28',
        status: 'Upcoming',
        detail: 'Consolidated specifications, assets, and verification notes.',
      },
    ],
    recentUpdates: [
      {
        author: 'Olivia Brooks',
        initials: 'OB',
        time: '22m ago',
        note: 'Uploaded revised Homepage-Design.fig frames with final section rhythm.',
      },
      {
        author: 'Ethan Sato',
        initials: 'ES',
        time: '3h ago',
        note: 'Attached Project-Overview.docx and component handoff scope.',
      },
    ],
  },
  {
    id: 'mobile-application',
    title: 'Mobile Application',
    description:
      'Focused companion mobile client bringing channel messaging, quiet notifications, and on-the-go task updates into a distraction-free pocket experience.',
    team: 'Core Engineering',
    channel: '#mobile-application',
    statusLabel: 'Design Review',
    progressPercent: 45,
    illustrativeLabel: 'Illustrative sample progress: 45%',
    nextDeadline: 'Oct 30 · Navigation Sign-Off',
    participants: [
      { initials: 'MC', name: 'Marcus Chen', role: 'Principal Engineer' },
      { initials: 'NP', name: 'Nadia Patel', role: 'Product Strategist' },
      { initials: 'OB', name: 'Olivia Brooks', role: 'Lead Product Designer' },
    ],
    taskSummary: {
      toDo: 3,
      inProgress: 2,
      inReview: 2,
      completed: 2,
    },
    milestones: [
      {
        id: 'm4',
        title: 'Core Information Architecture',
        window: 'Completed Oct 15',
        status: 'Completed',
        detail: 'Signed off on navigation hierarchy across Inbox and Projects.',
      },
      {
        id: 'm5',
        title: 'Mobile Drawer & Gesture QA',
        window: 'Active · Due Oct 25',
        status: 'In Progress',
        detail: 'Validating route switching and assistive focus traps on 375px.',
      },
      {
        id: 'm6',
        title: 'Notification Digest Framework',
        window: 'Upcoming · Nov 02',
        status: 'Upcoming',
        detail: 'Implementing priority-grouped updates linked to tasks.',
      },
    ],
    recentUpdates: [
      {
        author: 'Marcus Chen',
        initials: 'MC',
        time: '1h ago',
        note: 'Moved mobile navigation audit into active review with Product Design.',
      },
      {
        author: 'Nadia Patel',
        initials: 'NP',
        time: 'Yesterday',
        note: 'Published Q4 mobile roadmap checkpoints in Shared Presentations.',
      },
    ],
  },
  {
    id: 'brand-identity',
    title: 'Brand Identity',
    description:
      'Unified Northstar & FOSTER visual documentation governing geometric F symbol construction, monochrome usage rules, and presentation assets.',
    team: 'Brand Systems',
    channel: '#brand-systems',
    statusLabel: 'Wrapping Up',
    progressPercent: 85,
    illustrativeLabel: 'Illustrative sample progress: 85%',
    nextDeadline: 'Oct 29 · Final Kit Archive',
    participants: [
      { initials: 'ST', name: 'Sora Takahashi', role: 'Brand Systems Designer' },
      { initials: 'NP', name: 'Nadia Patel', role: 'Product Strategist' },
      { initials: 'OB', name: 'Olivia Brooks', role: 'Lead Product Designer' },
    ],
    taskSummary: {
      toDo: 1,
      inProgress: 1,
      inReview: 0,
      completed: 6,
    },
    milestones: [
      {
        id: 'm7',
        title: 'Geometric Mark & Clear-Space Grid',
        window: 'Completed Oct 10',
        status: 'Completed',
        detail: 'Verified light and dark monogram proportions from 16px to 128px.',
      },
      {
        id: 'm8',
        title: 'Official Guidelines Publication',
        window: 'Completed Oct 20',
        status: 'Completed',
        detail: 'Released Brand-Guidelines.pdf to all Northstar Studio departments.',
      },
      {
        id: 'm9',
        title: 'Executive Briefing Deck Archive',
        window: 'Active · Due Oct 29',
        status: 'In Progress',
        detail: 'Archiving final keynote templates in Shared Presentations.',
      },
    ],
    recentUpdates: [
      {
        author: 'Sora Takahashi',
        initials: 'ST',
        time: '4h ago',
        note: 'Added light/dark SVG construction plates inside Brand Assets folder.',
      },
      {
        author: 'Nadia Patel',
        initials: 'NP',
        time: '2d ago',
        note: 'Confirmed tone-of-voice standards match updated website copy.',
      },
    ],
  },
];

export const fileFolders: readonly FileFolderItem[] = [
  {
    id: 'all',
    name: 'All Workspace Files',
    description: 'Recent and pinned files across all Northstar Studio folders.',
    fileCount: 8,
  },
  {
    id: 'brand-assets',
    name: 'Brand Assets',
    description: 'Official brand guidelines, monograms, and vector geometry.',
    fileCount: 2,
  },
  {
    id: 'design-resources',
    name: 'Design Resources',
    description: 'Active UI libraries, artboards, and layout prototypes.',
    fileCount: 2,
  },
  {
    id: 'project-documents',
    name: 'Project Documents',
    description: 'Structured project briefs, specifications, and technical notes.',
    fileCount: 2,
  },
  {
    id: 'shared-presentations',
    name: 'Shared Presentations',
    description: 'Roadmap reviews, executive decks, and studio updates.',
    fileCount: 2,
  },
];

export const sharedFiles: readonly SharedFileItem[] = [
  {
    id: 'file-brand-guidelines',
    name: 'Brand-Guidelines.pdf',
    typeLabel: 'PDF Document',
    kind: 'pdf',
    size: '4.8 MB',
    owner: 'Nadia Patel',
    ownerInitials: 'NP',
    projectId: 'brand-identity',
    projectName: 'Brand Identity',
    folderId: 'brand-assets',
    folderName: 'Brand Assets',
    updated: 'Updated Today, 09:40',
    summary:
      'Complete monochrome palette, Poppins type ramp, and logo clear-space rules.',
  },
  {
    id: 'file-homepage-design',
    name: 'Homepage-Design.fig',
    typeLabel: 'Design Workspace',
    kind: 'fig',
    size: '18.4 MB',
    owner: 'Olivia Brooks',
    ownerInitials: 'OB',
    projectId: 'website-redesign',
    projectName: 'Website Redesign',
    folderId: 'design-resources',
    folderName: 'Design Resources',
    updated: 'Updated 2 hours ago',
    summary:
      'Editorial grid frames for Communication, Collaboration, Meetings, and Productivity sections.',
  },
  {
    id: 'file-project-overview',
    name: 'Project-Overview.docx',
    typeLabel: 'Word Document',
    kind: 'docx',
    size: '1.2 MB',
    owner: 'Ethan Sato',
    ownerInitials: 'ES',
    projectId: 'website-redesign',
    projectName: 'Website Redesign',
    folderId: 'project-documents',
    folderName: 'Project Documents',
    updated: 'Updated Yesterday',
    summary:
      'Shared project scope, deliverable owners, milestones, and technical acceptance notes.',
  },
  {
    id: 'file-product-roadmap',
    name: 'Product-Roadmap.pdf',
    typeLabel: 'Presentation PDF',
    kind: 'pdf',
    size: '3.1 MB',
    owner: 'Marcus Chen',
    ownerInitials: 'MC',
    projectId: 'mobile-application',
    projectName: 'Mobile Application',
    folderId: 'shared-presentations',
    folderName: 'Shared Presentations',
    updated: 'Updated Yesterday',
    summary:
      'Quarterly capability milestones spanning desktop collaboration and companion mobile client.',
  },
  {
    id: 'file-monogram-specs',
    name: 'FOSTER-Monogram-Specs.svg',
    typeLabel: 'Vector Asset',
    kind: 'svg',
    size: '142 KB',
    owner: 'Sora Takahashi',
    ownerInitials: 'ST',
    projectId: 'brand-identity',
    projectName: 'Brand Identity',
    folderId: 'brand-assets',
    folderName: 'Brand Assets',
    updated: 'Updated Oct 21',
    summary:
      'Precision-aligned geometric symbol vectors prepared for light and dark UI surfaces.',
  },
  {
    id: 'file-mobile-navigation-flow',
    name: 'Mobile-Navigation-Flow.fig',
    typeLabel: 'Design Workspace',
    kind: 'fig',
    size: '9.6 MB',
    owner: 'Olivia Brooks',
    ownerInitials: 'OB',
    projectId: 'mobile-application',
    projectName: 'Mobile Application',
    folderId: 'design-resources',
    folderName: 'Design Resources',
    updated: 'Updated Oct 22',
    summary:
      'Interactive drawer states, focus order overlays, and thumb-reach layout guides.',
  },
  {
    id: 'file-handoff-notes',
    name: 'Development-Handoff-Notes.docx',
    typeLabel: 'Word Document',
    kind: 'docx',
    size: '840 KB',
    owner: 'Elena Vance',
    ownerInitials: 'EV',
    projectId: 'website-redesign',
    projectName: 'Website Redesign',
    folderId: 'project-documents',
    folderName: 'Project Documents',
    updated: 'Updated Oct 22',
    summary:
      'Breakpoint verification matrix and accessibility checklist recorded during QA.',
  },
  {
    id: 'file-q4-briefing',
    name: 'Northstar-Q4-Briefing.pdf',
    typeLabel: 'Presentation PDF',
    kind: 'pdf',
    size: '5.4 MB',
    owner: 'Nadia Patel',
    ownerInitials: 'NP',
    projectId: 'brand-identity',
    projectName: 'Brand Identity',
    folderId: 'shared-presentations',
    folderName: 'Shared Presentations',
    updated: 'Updated Oct 19',
    summary:
      'Cross-department alignment presentation linking studio goals with active initiatives.',
  },
];

export const initialNotifications: readonly ProductivityNotificationItem[] = [
  {
    id: 'notif-olivia-task',
    category: 'Task assignment',
    message: 'Olivia assigned you a new design task.',
    context: 'Website Redesign · Finalize homepage design (Due Oct 24)',
    actor: 'Olivia Brooks',
    actorInitials: 'OB',
    timestamp: '12m ago',
    initiallyRead: false,
  },
  {
    id: 'notif-website-update',
    category: 'Project update',
    message: 'The Website Redesign project was updated.',
    context: 'Product Design · Homepage & Interactive Showcases milestone',
    actor: 'Elena Vance',
    actorInitials: 'EV',
    timestamp: '38m ago',
    initiallyRead: false,
  },
  {
    id: 'notif-ethan-doc',
    category: 'New shared file',
    message: 'Ethan shared a new project document.',
    context: 'Project Documents · Project-Overview.docx (1.2 MB)',
    actor: 'Ethan Sato',
    actorInitials: 'ES',
    timestamp: '1h ago',
    initiallyRead: false,
  },
  {
    id: 'notif-marcus-mention',
    category: 'Team mention',
    message: 'Marcus mentioned @Product Design in Mobile Navigation.',
    context: '#mobile-application · Ready for responsive drawer sign-off',
    actor: 'Marcus Chen',
    actorInitials: 'MC',
    timestamp: '2h ago',
    initiallyRead: true,
  },
  {
    id: 'notif-meeting-sync',
    category: 'Meeting update',
    message: 'Weekly Product Review decisions synced to Website Redesign.',
    context: 'Meetings · 3 action items and updated roadmap notes attached',
    actor: 'Nadia Patel',
    actorInitials: 'NP',
    timestamp: 'Yesterday',
    initiallyRead: true,
  },
];

export const upcomingDeadlines = [
  {
    id: 'dl-1',
    task: 'Finalize homepage design',
    project: 'Website Redesign',
    due: 'Oct 24',
    owner: 'Olivia Brooks',
  },
  {
    id: 'dl-2',
    task: 'Review mobile navigation',
    project: 'Mobile Application',
    due: 'Oct 25',
    owner: 'Marcus Chen',
  },
  {
    id: 'dl-3',
    task: 'Prepare development handoff',
    project: 'Website Redesign',
    due: 'Oct 28',
    owner: 'Ethan Sato',
  },
] as const;

export const studioActivityLedger = [
  {
    id: 'act-1',
    actor: 'Olivia Brooks',
    initials: 'OB',
    action: 'Updated Homepage-Design.fig inside Design Resources',
    project: 'Website Redesign',
    time: '22m ago',
  },
  {
    id: 'act-2',
    actor: 'Marcus Chen',
    initials: 'MC',
    action: 'Moved "Review mobile navigation" to In Review',
    project: 'Mobile Application',
    time: '1h ago',
  },
  {
    id: 'act-3',
    actor: 'Ethan Sato',
    initials: 'ES',
    action: 'Shared Project-Overview.docx with Engineering & Design',
    project: 'Website Redesign',
    time: '3h ago',
  },
  {
    id: 'act-4',
    actor: 'Sora Takahashi',
    initials: 'ST',
    action: 'Published Brand-Guidelines.pdf v2.4 across Brand Assets',
    project: 'Brand Identity',
    time: 'Yesterday',
  },
] as const;

export const connectedWorkflowStages: readonly WorkflowStageItem[] = [
  {
    id: 'discussion',
    step: '01',
    title: 'A team starts a discussion',
    summary:
      'An alignment question or design review begins in an organized FOSTER channel or meeting.',
    pillarLabel: 'Communication & Meetings',
    artifactEyebrow: 'Channel Thread · #website-redesign',
    artifactTitle: 'Homepage spacing & handoff readiness review',
    artifactMeta: 'Olivia Brooks, Marcus Chen, Elena Vance · Today, 10:15',
    artifactBody:
      '"Once the monochrome editorial layout is finalized, let us package the handoff notes and attach the Figma frames inside the Website Redesign workspace."',
    linkedReferences: ['Originating channel: #website-redesign', '3 participants'],
  },
  {
    id: 'project',
    step: '02',
    title: 'A project is organized',
    summary:
      'Decisions move directly into a structured project space with shared milestones and team ownership.',
    pillarLabel: 'Collaboration',
    artifactEyebrow: 'Active Project · Northstar Studio',
    artifactTitle: 'Website Redesign — Product Design',
    artifactMeta: '4 contributors · Milestone 2 of 3 active',
    artifactBody:
      'Project context keeps the originating discussion thread, active deliverables, and upcoming Oct 28 handoff deadline in one place.',
    linkedReferences: ['Team: Product Design', 'Linked channel: #website-redesign'],
  },
  {
    id: 'tasks',
    step: '03',
    title: 'Tasks are assigned',
    summary:
      'Concrete deliverables receive clear owners, priorities, due dates, and trackable progress statuses.',
    pillarLabel: 'Productivity · Tasks',
    artifactEyebrow: 'Assigned Task · Priority: High',
    artifactTitle: 'Finalize homepage design',
    artifactMeta: 'Assigned to Olivia Brooks · Status: In Progress · Due Oct 24',
    artifactBody:
      'Linked directly from the Website Redesign project scope so everyone sees who owns the next step without manual status meetings.',
    linkedReferences: ['Owner: Olivia Brooks', 'Next task: Prepare development handoff'],
  },
  {
    id: 'files',
    step: '04',
    title: 'Files are shared',
    summary:
      'Design canvases, specifications, and project briefs live alongside the tasks that depend on them.',
    pillarLabel: 'Productivity · Files',
    artifactEyebrow: 'Shared File · Design Resources',
    artifactTitle: 'Homepage-Design.fig & Project-Overview.docx',
    artifactMeta: '18.4 MB · Updated 2 hours ago · Linked to Website Redesign',
    artifactBody:
      'Work stays organized by folder and project context rather than disappearing into disconnected email threads or ad-hoc chat attachments.',
    linkedReferences: ['Folder: Design Resources', 'Brief: Project-Overview.docx'],
  },
  {
    id: 'updates',
    step: '05',
    title: 'Updates keep everyone informed',
    summary:
      'Quiet, context-rich notifications alert team members when tasks progress or documents arrive.',
    pillarLabel: 'Productivity · Notifications',
    artifactEyebrow: 'Studio Notification · 12m ago',
    artifactTitle: 'Olivia assigned you a new design task.',
    artifactMeta: 'Linked context: Website Redesign · Finalize homepage design',
    artifactBody:
      'Every update preserves why something changed and which project or file it connects to—keeping teams aligned without constant interruptions.',
    linkedReferences: ['Mark read / unread', 'Single-click return to context'],
  },
];
