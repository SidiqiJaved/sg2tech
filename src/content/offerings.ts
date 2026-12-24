/**
 * The four solution areas. Describe capabilities only: nothing here may read as a completed
 * client engagement. Each example, shown under "How it works", describes the process, never a
 * client or a result. No em dashes.
 */
export type OfferingId = 'modernization' | 'marketing' | 'custom' | 'ai'

type Pair = readonly [title: string, detail: string]

export interface Offering {
  id: OfferingId
  name: string
  /** The kind of service, for structured data on the service page. */
  serviceType: string
  /** A shorter label for the header menu and footer, where the full name would wrap. */
  navName?: string
  path: string
  /** One line used on the homepage and solutions index. */
  summary: string
  headline: string
  lead: string
  problem: { title: string; lead: string; points: readonly string[] }
  deliverTitle: string
  deliver: readonly Pair[]
  /** Heading of the three-column "How it comes together" block. */
  togetherTitle: string
  applies: { software: string; data: string; intelligence: string }
  example: { title: string; text: string }
  industries: string
  closing: string
  /** Body text of the closing call to action. */
  cta: string
}

export const offerings: readonly Offering[] = [
  {
    id: 'modernization',
    name: 'Enterprise Modernization',
    serviceType: 'Enterprise application modernization',
    path: '/solutions/enterprise-modernization/',
    summary:
      'Modernize legacy applications, migrate reporting platforms and replace manual processes while keeping daily operations running.',
    headline: 'Modernize without losing what works.',
    lead: 'We update applications and reports in stages so your team can keep working during the transition.',
    problem: {
      title: 'When updating a critical system carries risk.',
      lead: 'A change to one application can affect reports, integrations and daily operations.',
      points: [
        'A critical application depends on undocumented business rules.',
        'Reports take days to assemble, and two of them disagree.',
        'Staff track approvals in spreadsheets and rely on email for updates.',
      ],
    },
    deliverTitle: 'What we deliver',
    deliver: [
      [
        'Application modernization',
        'Update critical applications while preserving the business rules your team relies on.',
      ],
      [
        'Report migration and validation',
        'Business intelligence modernization and report migration, including Tableau to Power BI, with figures checked against the old reports.',
      ],
      [
        'Data platform modernization',
        'Move data to a structure with shared definitions and a source you can trace.',
      ],
      [
        'Workflow transformation',
        'Redesign manual processes and automate the routine steps inside them.',
      ],
    ],
    togetherTitle: 'What modernization changes',
    applies: {
      software: 'Applications and workflows rebuilt around how the work is done now.',
      data: 'Your team can compare past and current figures and trace them to their source.',
      intelligence: 'Reporting that shows what needs a decision, not only what happened.',
    },
    example: {
      title: 'Moving from Tableau to Power BI',
      text: 'We migrate your Tableau reports to Power BI. Your team can compare the results and review any differences before retiring the original reports.',
    },
    industries:
      'Long-lived systems and manual reporting are common to healthcare, public services and professional services alike.',
    closing: 'Which system or report is holding you back?',
    cta: 'Tell us which application or report it is, and what it costs you today.',
  },
  {
    id: 'marketing',
    name: 'Marketing Intelligence & Analytics',
    serviceType: 'Marketing intelligence and analytics',
    path: '/solutions/marketing-intelligence/',
    summary:
      'Bring campaign data together, compare performance across channels and see where your marketing budget delivers results.',
    headline: 'See which campaigns generate leads.',
    lead: 'We connect campaign spend, leads and conversions so you can compare performance across channels.',
    problem: {
      title: 'Campaign metrics differ across platforms.',
      lead: 'Marketing information is fragmented by design: each platform measures what it can see.',
      points: [
        'Two reports disagree about the same campaign.',
        'Teams spend hours combining exports before they can review performance.',
        'Campaign reports show clicks and leads, but sales records sit in a separate system.',
      ],
    },
    deliverTitle: 'What we deliver',
    deliver: [
      [
        'Unified campaign and channel measurement',
        'Compare campaign spend, leads and conversions across channels using consistent definitions.',
      ],
      [
        'Salesforce Marketing Cloud Intelligence',
        'Marketing data consolidation and performance reporting (formerly Datorama).',
      ],
      [
        'Executive dashboards',
        'Power BI dashboards for marketing performance, built around the decisions they support.',
      ],
      ['Marketing analytics', 'See which campaigns contribute to leads and sales.'],
    ],
    togetherTitle: 'How teams compare campaign results',
    applies: {
      software: 'Review performance across channels in one dashboard.',
      data: 'Compare costs and results using the same definition of a lead.',
      intelligence: 'Highlights what changed and what deserves a closer look.',
    },
    example: {
      title: 'Comparing campaign performance',
      text: 'We agree on what counts as a lead, align campaign names across channels and connect spend to results. Your team can then compare cost per lead across email, paid search and events.',
    },
    industries:
      'Any organization that markets through several channels meets the same problem, from health services to media and professional services.',
    closing: 'What do you wish you could measure?',
    cta: 'Tell us which channels you run and what you cannot see yet.',
  },
  {
    id: 'custom',
    name: 'Custom Software & Systems Integration',
    serviceType: 'Custom software development, API development and systems integration',
    navName: 'Custom Software & Integration',
    path: '/solutions/custom-software-integration/',
    summary:
      'Build software around the way your teams work and connect the systems they already use.',
    headline: 'Software built around the way you work.',
    lead: 'We build applications and integrations for workflows your existing tools cannot handle.',
    problem: {
      title: 'Where manual handoffs slow work down.',
      lead: 'Repeated data entry and file transfers can delay orders, approvals and invoices.',
      points: [
        'The same information is typed into more than one system.',
        'A process lives in spreadsheets because no product matches it.',
        'Teams export, reformat and upload to move work along.',
      ],
    },
    deliverTitle: 'What we deliver',
    deliver: [
      [
        'Custom software engineering',
        'Web applications and internal platforms designed around a specific workflow.',
      ],
      [
        'Enterprise product development',
        'We define the release scope, build the application and document how to maintain it.',
      ],
      [
        'Connected business systems',
        'Finance, CRM, operations and multi-location tools working from the same information.',
      ],
      [
        'API development and integration',
        'We build APIs that connect your applications so sales, finance and operations can work from the same records.',
      ],
    ],
    togetherTitle: 'What a connected system changes',
    applies: {
      software:
        'Teams can complete a task without switching between applications to copy information.',
      data: 'Entered once, kept consistent and trusted wherever it appears.',
      intelligence: 'Alerts and decision support where they help someone act.',
    },
    example: {
      title: 'From order entry to finance',
      text: 'When a sales rep enters an order, the finance team can review it for invoicing and flag missing details without retyping the order.',
    },
    industries:
      'Disconnected systems appear in distribution, public services, healthcare administration and any organization that has grown tool by tool.',
    closing: 'What would you like to build?',
    cta: 'Tell us where your team re-enters data or switches between tools.',
  },
  {
    id: 'ai',
    name: 'AI Agents & Workflow Automation',
    serviceType: 'AI agents and workflow automation',
    path: '/solutions/ai-workflows/',
    summary:
      'Build AI agents that find information, prepare responses and automate routine steps while people review important decisions.',
    headline: 'AI tools your team can review and control.',
    lead: 'We design AI for specific outcomes, inside the systems you already run, with people approving the key steps.',
    problem: {
      title: 'Bringing AI into daily operations.',
      lead: 'Moving from a trial to daily use requires approved data sources, clear permissions and a review process.',
      points: [
        'Trials sit outside the systems where work actually happens.',
        'Answers cannot be traced to information the organization approves.',
        'Teams need clear rules for which actions require approval.',
      ],
    },
    deliverTitle: 'What we design and build',
    deliver: [
      [
        'AI agents for multi-step tasks',
        'Multi-step work that gathers information, drafts and routes, within limits you set.',
      ],
      [
        'Intelligent process automation',
        'Routine handling automated, with exceptions sent to a person.',
      ],
      [
        'Knowledge retrieval and decision support',
        'Answers and recommendations drawn from your approved information, with their sources.',
      ],
      [
        'AI-enabled applications',
        'AI placed inside business applications, with human approval before important actions.',
      ],
    ],
    togetherTitle: 'What AI changes, and what stays with people',
    applies: {
      software: 'AI inside the systems and workflows your teams already use.',
      data: 'Grounded in information you approve, with access controlled.',
      intelligence: 'It suggests and drafts. People review and approve the key steps.',
    },
    example: {
      title: 'Supplier responses with human review',
      text: 'An AI assistant retrieves the relevant policy, drafts a response and shows the source. A member of your team checks the answer and decides whether to send it.',
    },
    industries:
      'The pattern applies wherever skilled people repeat the same research, drafting or routing work.',
    closing: 'Which task should take less of your team’s time?',
    cta: 'Tell us the task, who does it today and how often.',
  },
]

export const offering = (id: OfferingId) => offerings.find((item) => item.id === id)!
