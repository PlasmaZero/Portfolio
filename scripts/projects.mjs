// Copy is grounded in the owner's resumes and public repository documentation.
export const projects = [
  {
    slug: 'night-shift', name: 'Night Shift', subtitle: 'Keep an eye on the machine.', category: 'Game development', filters: ['Games'], type: 'Co-op survival horror prototype', visual: 'game', color: 'lilac', repo: 'Night-Shift---Roblox-Game',
    stack: ['Luau', 'Roblox Studio', 'Rojo', 'State machines'],
    media: [{
      file: 'night-shift-helios.jpg', width: 1672, height: 941,
      label: 'Concept illustration',
      alt: 'The SENTINEL hovers beside a red repair terminal in a dim HELIOS-7 corridor.',
      caption: 'The SENTINEL at HELIOS-7. AI-generated concept illustration.'
    }],
    summary: 'Repair a research facility with your crew while the SENTINEL moves whenever everyone looks away.',
    overview: 'In Night Shift, one player can keep the SENTINEL in sight while another repairs a terminal. The last repair cuts the power. From that moment, the crew has 50 seconds to get back to the elevator.',
    challenge: 'A terminal needs your attention at the exact moment the corridor does. Players need enough information to decide when to finish a repair, hand it off, or draw the machine away from a teammate.',
    details: [
      ['Hand off a repair', 'The work-order display lists rooms with open terminals. Calibration takes several timed checks, and completed stages stay on the panel when a teammate takes over.'],
      ['Read the SENTINEL', 'An unobstructed sightline freezes the machine. Its visor changes color when it hears a sound or starts a chase. A thrown decoy can lure it away from a repair, but a visible player takes priority.'],
      ['Get the crew to the elevator', 'Each player has to reach the lift to earn an escape. One survivor advances the crew to the next night. Clearing Night 5 unlocks Overtime, where a failed extraction sends the crew back to Night 1.']
    ],
    architecture: ['Player input and crew HUD', 'Server-side round and AI logic', 'Facility and player statistics'],
    note: 'The source includes a Rojo setup for Roblox Studio, a multi-client playtest guide, and Luau regression checks for calibration timing and round progression.'
  },
  {
    slug: 'college-comparison', name: 'CollegeComparison', subtitle: 'What does a higher college price buy?', category: 'Data visualization', filters: ['Data & finance'], type: 'Collaborative visual analytics capstone', repo: 'CollegeComparison',
    stack: ['D3.js', 'Python', 'JavaScript', 'pandas', 'scikit-learn'],
    summary: 'A four-chart dashboard for comparing net price, graduate debt, completion, and earnings across 1,911 U.S. colleges.',
    overview: 'Matthew Chang and I built this dashboard for our CSE 332 capstone. Pick a group of colleges in one chart and the other three highlight the same schools, so you can follow the group from cost and aid to debt and earnings.',
    challenge: 'Some schools report earnings but lack debt or completion figures. Each chart shows how many schools have the values it needs, so readers can see who is included in a comparison.',
    details: [
      ['Follow a group across charts', 'Drag a box around schools in a scatterplot or select a range on a parallel axis. The dashboard links each school by its College Scorecard ID and updates the group medians and highlights.'],
      ['Compare costs at different incomes', 'Switch from overall net price to the price reported for lower- or higher-income families. State and public or private filters narrow the comparison to the schools a reader wants to explore.'],
      ['Find schools with similar profiles', 'A Python pipeline standardizes seven measures and computes principal components. The profile chart keeps the national coordinates fixed as filters change, so a school stays in the same place when the comparison group narrows.']
    ],
    architecture: ['College Scorecard archive', 'Python analysis pipeline', 'Four linked D3 views'],
    note: 'Daniel Zhou and Matthew Chang built this project using the May 2025 College Scorecard archive. The earnings figures describe groups of former students at each institution.',
    media: [
      { file: 'college-comparison-overview.jpg', width: 1280, height: 720, label: 'Dashboard screenshot', alt: 'CollegeComparison dashboard showing nationwide cost and debt scatterplots, median net prices by school type, and a parallel coordinates chart.', caption: 'The national view compares 1,911 colleges across four linked charts.' },
      { file: 'college-comparison-profiles.jpg', width: 1280, height: 720, alt: 'Dashboard filtered to New York, with public colleges highlighted in teal across the cost, profile, group median, and parallel coordinates charts.', caption: 'Selecting public colleges highlights 40 of the 166 New York schools. Colleges with similar costs and outcomes appear near each other in the profile chart.' }
    ]
  },
  {
    slug: 'evhunter', name: 'EVHunter', subtitle: 'Making odds easier to compare.', category: 'Full-stack', filters: ['Full-stack', 'Data & finance'], type: 'Full-stack application', visual: 'odds', color: 'mint', repo: 'EVHunter',
    stack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis', 'Python', 'TypeScript'],
    summary: 'A full-stack workspace for sports odds comparison, expected-value analysis, and manual bet tracking.',
    overview: 'EVHunter brings odds comparison, pricing calculations, and manual tracking into one application. A Next.js interface connects to a Python API, with PostgreSQL for records and Redis for collection coordination.',
    challenge: 'Odds only become comparable when outcomes, fees, and limits line up. The application also needs to keep monetary records consistent when requests arrive at the same time.',
    details: [
      ['Compare matching outcomes', 'Implemented fee-adjusted arbitrage and fractional-Kelly calculations with explicit cent rounding, liquidity limits, and stake allocation.'],
      ['Separate demo and live records', 'Kept demonstration data isolated from live records so a test session does not become part of the real tracking history.'],
      ['Protect session and balance state', 'Added signed sessions, CSRF protection, login throttling, and transaction-backed settlement with integration tests for concurrent requests and duplicate balance updates.']
    ],
    architecture: ['Next.js interface', 'FastAPI service', 'PostgreSQL + Redis'],
    note: 'An analytics and manual tracking project. It does not automatically submit bets. The diagram is illustrative, not live odds.'
  },
  {
    slug: 'damd-wallet', name: 'DAMD Treasury', subtitle: 'Shared funds. Explicit decisions.', category: 'Blockchain', filters: ['Full-stack'], type: 'Collaborative blockchain prototype', visual: 'wallet', color: 'peach', repo: 'damd-treasury-wallet',
    stack: ['React', 'Solidity', 'ethers.js', 'MetaMask'],
    summary: 'A collaborative treasury-wallet prototype with multi-owner approvals, timelocks, and spending caps.',
    overview: 'DAMD explores controlled payments from a shared treasury in an Ethereum test environment. The React interface exposes a proposal workflow, while Solidity contracts enforce approvals, delays, and spending limits.',
    challenge: 'A shared wallet needs to communicate who can act, what approvals remain, and when a payment becomes executable. The interface must stay synchronized as accounts, networks, and contract state change.',
    details: [
      ['Make approvals visible', 'Collaborated on a prototype supporting test ETH deposits, M-of-N owner approvals, payment timelocks, and per-payment and daily spending caps.'],
      ['Connect interface and contract state', 'Integrated an ethers.js service for contract reads, transaction previews, signing requests, and refreshes after confirmations, account changes, and network switches.'],
      ['Check the delivery path', 'Added GitHub Actions checks for linting, contract compilation, service and contract tests, and production builds.']
    ],
    architecture: ['React interface', 'ethers.js + MetaMask', 'Solidity contracts'],
    note: 'A collaborative, unaudited test-fund prototype. It is not intended to hold real funds.'
  },
  {
    slug: 'student-success', name: 'Student Success Analytics', subtitle: 'Finding patterns behind the records.', category: 'Data visualization', filters: ['Data & finance'], type: 'Course project', visual: 'scatter', color: 'blue', repo: null,
    stack: ['Python', 'pandas', 'scikit-learn', 'D3.js'],
    summary: 'An exploratory dashboard connecting a Python analysis pipeline with coordinated, interactive D3.js views.',
    overview: 'This course project explores 500 student records through dimensionality reduction and clustering. A Python pipeline prepares the data, and coordinated D3.js views let a viewer inspect components and cluster assignments.',
    challenge: 'A table of many variables can obscure the structure in a dataset. The goal was to make that structure explorable while keeping the preprocessing and analysis steps explicit.',
    details: [
      ['Prepare the records', 'Processed 500 student records with imputation and standardization before analysis.'],
      ['Reduce and group dimensions', 'Applied principal component analysis and k-means to explore lower-dimensional patterns and groupings.'],
      ['Connect the views', 'Built coordinated D3.js views with component selection and clustering controls.']
    ],
    architecture: ['Student records', 'Python analysis pipeline', 'Coordinated D3.js views'],
    note: 'Described in the software engineering resume. A public repository is not linked. The visual uses illustrative points, not student records.'
  },
  {
    slug: 'gex', name: 'GEX Dashboard', subtitle: 'An options chain, made readable.', category: 'Financial analytics', filters: ['Data & finance', 'Full-stack'], type: 'Streaming analytics dashboard', visual: 'bars', color: 'mint', repo: 'GEX',
    stack: ['TypeScript', 'Node.js', 'Canvas', 'SSE'],
    media: [{
      file: 'gex-dashboard.png', width: 2880, height: 3592,
      alt: 'GEX dashboard showing gamma exposure by strike in simulation mode',
      label: 'Interface · simulated data',
      caption: 'GEX Dashboard running in simulation mode.'
    }],
    summary: 'Options analytics with gamma exposure by strike, gamma-flip levels, and streaming browser updates.',
    overview: 'GEX separates pricing calculations, provider adapters, and the streaming server. The browser visualizes options exposure while the server shares one upstream polling loop per symbol across viewers.',
    challenge: 'An options dashboard needs consistent calculations and clear feed behavior. Multiple viewers should not multiply upstream polling, and stale or failed feeds need to be handled explicitly.',
    details: [
      ['Calculate exposure consistently', 'Computed Black-Scholes gamma from option-chain inputs and displayed exposure by strike, gamma-flip levels, and call/put walls.'],
      ['Share work across viewers', 'Integrated Cboe delayed data and a Tradier adapter, with shared polling and client-specific Server-Sent Events.'],
      ['Test the boundaries', 'Checked gamma against numerical derivatives and covered market calendars, upstream failures, and idle stream restarts.']
    ],
    architecture: ['Option-chain providers', 'Pricing + shared polling', 'SSE + Canvas views'],
    note: 'Dealer positioning is modeled using explicit assumptions. Data latency depends on the provider. The interface screenshot shows simulation mode, not a live market feed.'
  },
  {
    slug: 'robinhood-agent', name: 'Robinhood Agent', subtitle: 'From a prompt to a tool-driven workflow.', category: 'AI & automation', filters: ['AI & automation'], type: 'Python agent project', visual: 'agent', color: 'lilac', repo: 'Robinhood-Agent',
    stack: ['Python', 'Claude Agent SDK', 'MCP', 'OAuth'],
    summary: 'A Python agent connecting portfolio review and proposed trades through an authenticated MCP interface.',
    overview: 'The project connects a Claude Agent SDK loop to the Robinhood MCP interface. Strategy instructions guide analysis, while configuration controls which tools the agent can access.',
    challenge: 'An agent that can read a portfolio and propose actions needs a deliberate separation between analysis and execution. Prompt instructions alone are not an enforcement boundary.',
    details: [
      ['Connect authenticated tools', 'Used an OAuth-authenticated MCP connection to review holdings, buying power, and proposed trades.'],
      ['Keep execution opt-in', 'Configured dry-run defaults and a tool allowlist that excludes order-placement tools unless live trading is explicitly enabled.'],
      ['Support repeatable workflows', 'Added configurable strategy instructions, symbol restrictions, prompt-level spending limits, and one-shot or scheduled execution.']
    ],
    architecture: ['Strategy instructions', 'Agent + tool allowlist', 'OAuth-authenticated MCP'],
    note: 'Prompt-level limits are instructions, not guaranteed financial controls. The project defaults to dry-run analysis.'
  },
  {
    slug: 'candleview', name: 'CandleView', subtitle: 'A modular engine, from data to execution.', category: 'Systems engineering', filters: ['Data & finance'], type: 'Python research engine', visual: 'pipeline', color: 'blue', repo: 'CandleView',
    stack: ['Python', 'FastAPI', 'SQLite', 'Broker adapters'],
    summary: 'A modular strategy engine separating market data, strategy logic, risk management, and broker execution.',
    overview: 'CandleView organizes a trading research workflow into independent layers. Data providers feed strategies, risk rules constrain proposed actions, and broker adapters handle execution interfaces.',
    challenge: 'Mixing data access, strategy logic, and order handling makes experimentation difficult. The project uses modules so those responsibilities can be developed separately.',
    details: [
      ['Separate the data layer', 'Organized historical and current market inputs alongside technical indicator calculations.'],
      ['Make strategies pluggable', 'Provided momentum breakout and options-flow strategies with market-hour, volume, and earnings-date filters.'],
      ['Keep risk and logging explicit', 'Included configurable per-trade risk, daily loss shutdown, position sizing, and a SQLite/CSV journal with terminal and optional web views.']
    ],
    architecture: ['Data + indicators', 'Strategy + risk', 'Broker adapters + journal'],
    note: 'A research and educational project with paper-trading support. No trading performance is claimed.'
  },
  {
    slug: 'trend-pullback', name: 'Trend & Pullback Indicator', subtitle: 'Turning market rules into clear states.', category: 'Technical indicators', filters: ['Data & finance'], type: 'TradingView indicator', visual: 'trend', color: 'peach', repo: 'ma-ema-rsi-trend-pullback',
    stack: ['Pine Script v6', 'TradingView', 'Alerts'],
    summary: 'A configurable indicator combining moving-average trends, RSI crossovers, and pullback conditions.',
    overview: 'The indicator expresses trading rules through long, short, and flat states. Multiple entry modes let the same charting tool combine trend-following and pullback conditions.',
    challenge: 'Entry and exit conditions can overlap. The project makes state transitions explicit and prioritizes exits so alerts follow a consistent sequence.',
    details: [
      ['Configure the entry logic', 'Created three entry modes combining moving-average trends, RSI crossovers, and pullback conditions.'],
      ['Track position state', 'Represented long, short, and flat states with explicit exit priority.'],
      ['Surface state changes', 'Added entry and exit alerts for use within TradingView.']
    ],
    architecture: ['Chart inputs', 'Trend + RSI rules', 'State + alerts'],
    note: 'An indicator project, not a claim of trading returns. The illustration is not live market data.'
  }
];
