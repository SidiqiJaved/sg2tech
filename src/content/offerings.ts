/**
 * The four solution areas. Describe capabilities only: nothing here may read as a completed
 * client engagement, and every example is labelled as a typical scenario on the page. No em dashes.
 */
export type OfferingId = 'modernization' | 'marketing' | 'custom' | 'ai'

type Pair = readonly [title: string, detail: string]

export interface Offering {
  id: OfferingId
  name: string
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
    path: '/solutions/enterprise-modernization/',
    summary:
      'Replace aging applications, reports and manual routines without losing what the business depends on.',
    headline: 'Modernize without losing what works.',
    lead: 'We move aging applications, reporting and manual routines onto foundations your teams can rely on and change.',
    problem: {
      title: 'Old systems make every change expensive.',
      lead: 'The business has moved on. The tools underneath it have not.',
      points: [
        'An application nobody wants to touch still runs a critical process.',
        'Reports take days to assemble, and two of them disagree.',
        'Work moves through spreadsheets, email and memory.',
      ],
    },
    deliverTitle: 'What we deliver',
    deliver: [
      [
        'Application modernization',
        'Rebuild or extend legacy applications while keeping the business rules they encode.',
      ],
      [
        'Reporting you can trust, on a current platform',
        'Business intelligence modernization and report migration, including Tableau to Power BI.',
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
      data: 'History migrated, reconciled against the old source and kept traceable.',
      intelligence: 'Reporting that shows what needs a decision, not only what happened.',
    },
    example: {
      title: 'Moving monthly reporting to a current platform',
      text: 'A services firm moves its monthly reporting from a legacy tool to Power BI. Each figure is checked against the old report before the old report is retired.',
    },
    industries:
      'Long-lived systems and manual reporting are common to healthcare, public services and professional services alike.',
    closing: 'Which system or report is holding you back?',
    cta: 'Tell us which application or report it is, and what it costs you today.',
  },
  {
    id: 'marketing',
    name: 'Marketing Intelligence',
    path: '/solutions/marketing-intelligence/',
    summary: 'Measure campaigns and channels the same way, and see which ones produce results.',
    headline: 'Know what your marketing achieves.',
    lead: 'We bring campaign and channel information into one measured view, so results can be compared and questioned.',
    problem: {
      title: 'Every channel reports its own version of success.',
      lead: 'Marketing information is fragmented by design: each platform measures what it can see.',
      points: [
        'Two reports disagree about the same campaign.',
        'The week goes into assembling numbers instead of reading them.',
        'Nobody can say which channels create customers and which only create activity.',
      ],
    },
    deliverTitle: 'What we deliver',
    deliver: [
      [
        'Unified campaign and channel measurement',
        'Channels compared on shared definitions instead of each platform’s own.',
      ],
      [
        'Salesforce Marketing Cloud Intelligence',
        'Marketing data consolidation and performance reporting (formerly Datorama).',
      ],
      [
        'Power BI reporting',
        'Marketing performance dashboards built around the decisions they support.',
      ],
      [
        'Marketing analytics',
        'Campaign measurement, attribution and customer journey analysis, with reporting that refreshes itself.',
      ],
    ],
    togetherTitle: 'What a measured view changes',
    applies: {
      software: 'Connectors and reporting tools that remove manual exports.',
      data: 'One model for spend, response and results, with agreed definitions.',
      intelligence: 'Highlights what changed and what deserves a closer look.',
    },
    example: {
      title: 'One definition of a lead',
      text: 'A membership organization compares email, search and event campaigns after agreeing one definition of a lead and measuring every channel against it.',
    },
    industries:
      'Any organization that markets through several channels meets the same problem, from health services to media and professional services.',
    closing: 'What do you wish you could measure?',
    cta: 'Tell us which channels you run and what you cannot see yet.',
  },
  {
    id: 'custom',
    name: 'Custom Software & Integration',
    path: '/solutions/custom-software-integration/',
    summary:
      'Software for the work off-the-shelf tools cannot handle, connected to the systems you already run.',
    headline: 'Software built around the way you work.',
    lead: 'If a standard product fits, use it. When the workflow is distinctive or several systems must work as one, we engineer what is missing.',
    problem: {
      title: 'The tools do not fit, so people work around them.',
      lead: 'Custom software earns its cost when the gaps are filled by hand every day.',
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
        'Product discipline from scope through release, with maintainable code.',
      ],
      [
        'Connected business systems',
        'Finance, CRM, operations and multi-location tools working from the same information.',
      ],
      [
        'System integrations',
        'APIs and data pipelines between your systems and the services you rely on.',
      ],
    ],
    togetherTitle: 'What a connected system changes',
    applies: {
      software: 'The application, its interfaces and the integrations behind it.',
      data: 'Entered once, kept consistent and trusted wherever it appears.',
      intelligence: 'Alerts and decision support where they help someone act.',
    },
    example: {
      title: 'Orders typed once',
      text: 'A distributor connects order entry to finance, so an order is entered once and appears correctly in both.',
    },
    industries:
      'Disconnected systems appear in distribution, public services, healthcare administration and any organization that has grown tool by tool.',
    closing: 'Tell us what you need to build.',
    cta: 'Tell us what your team re-enters, exports or works around.',
  },
  {
    id: 'ai',
    name: 'AI & Agentic Workflows',
    path: '/solutions/ai-workflows/',
    summary:
      'AI agents and workflows designed around your processes, with people approving the key steps.',
    headline: 'AI built into the work, with people in control.',
    lead: 'We design AI for specific outcomes, inside the systems you already run, with people approving the key steps.',
    problem: {
      title: 'An experiment is not a working process.',
      lead: 'AI is only useful when it fits the work and people can trust what it does.',
      points: [
        'Trials sit outside the systems where work actually happens.',
        'Answers cannot be traced to information the organization approves.',
        'Nobody has decided which steps may run alone and which need a person.',
      ],
    },
    deliverTitle: 'What we design and build',
    deliver: [
      [
        'AI agents and agentic workflows',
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
        'AI placed inside business applications, with human-in-the-loop approval for consequential actions.',
      ],
    ],
    togetherTitle: 'What AI changes, and what stays with people',
    applies: {
      software: 'AI inside the systems and workflows your teams already use.',
      data: 'Grounded in information you approve, with access controlled.',
      intelligence: 'It suggests and drafts. People review and approve the key steps.',
    },
    example: {
      title: 'Supplier questions answered with review',
      text: 'An agent prepares answers to supplier questions from approved documents. A person reviews each answer before it is sent.',
    },
    industries:
      'The pattern applies wherever skilled people repeat the same research, drafting or routing work.',
    closing: 'Which task should take less of your team’s time?',
    cta: 'Tell us the task, who does it today and how often.',
  },
]

export const offering = (id: OfferingId) => offerings.find((item) => item.id === id)!
