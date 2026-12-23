// Every page is generated from this file. After an edit, run: node build.mjs
// slug: the page address. figure: a chart in build.mjs. code: a folder in Selrach84/selected-projects.
// person: the zero-based step where a person takes over (yellow), and personNote says what they do.
// origin, who and when: from the public résumé. deep: a heading, then paragraphs. notes: a public write-up.
export const projects = [
  {
    name: 'Two-Agent QA Classifier', slug: 'qa-classifier', figure: 'notes', person: 3, personNote: 'An operator takes it from here',
    origin: 'US contract, 2026', who: 'Real estate consulting firm, USA', when: 'July to September 2026, contract',
    deep: ['Why I measured precision too', 'Accuracy asks how often a note got the right label: 99.4%. Precision asks how often a flag was right: 98.2%.', 'False alarms were the original problem. A system can label almost every note correctly and still waste an operator’s morning, so I tracked the flags separately.'],
    tags: ['Evaluated', 'Property operations', 'LLM evaluation'],
    summary: '99.4% accuracy on 1,581 hand-reviewed notes.',
    stack: 'LLM agents, PostgreSQL, model evaluation',
    problem: 'A keyword search treated “no leak found” as a leak. After enough false alarms, operators stopped trusting the flags.',
    solution: 'I built two agents that check what happened, when it happened and whether anyone resolved the issue.',
    steps: [
      ['file-text', 'Job notes', 'Read the full maintenance note so a single word can’t trigger an alert on its own.'],
      ['brain-circuit', 'Classify', 'Check for negation, past events and completed repairs before classifying an issue as open.'],
      ['clipboard-check', 'Review', 'Before relying on it, compare its decisions with human judgments and review every disagreement.'],
      ['database', 'Report', 'Save results in PostgreSQL, alert operators and assemble a daily digest.']
    ],
    result: 'On 1,581 hand-adjudicated notes, the classifier achieved 99.4% note-level accuracy and 98.2% precision on flagged issues.'
  },
  {
    name: 'ERP Order Assistant', slug: 'erp-order-assistant', figure: 'order', person: 3, personNote: 'Staff submit the order',
    origin: 'December 2026', when: 'December 2026',
    deep: ['What the live checks caught', 'A reply that sounds right doesn’t prove the right thing happened. I built probes that compare the ERP records with the emails the assistant actually sent.', 'They found three kinds of problem: customers who could be mistaken for each other, missing mail headers, and units of measure that didn’t match the ERP item.'],
    tags: ['Deployed', 'Customer service', 'Order intake'],
    summary: 'Purchase orders become drafts that staff approve.',
    stack: 'ERPNext, Frappe, Telegram, email',
    problem: 'Staff needed to answer order questions and re-enter purchase orders without exposing another customer’s records.',
    solution: 'I connected email and Telegram to ERPNext and kept a staff member in charge of submitting each order.',
    steps: [
      ['mail', 'Intake', 'Read the request and collect its attachments from email or Telegram.'],
      ['contact', 'Identify', 'Match the customer before looking up orders, deliveries or invoices. Escalate ambiguous matches.'],
      ['file-text', 'Draft', 'Prepare a sales order draft with the purchase order attached. Check item units against the ERP record.'],
      ['user-round', 'Approve', 'Leave submission to staff and verify outgoing messages against the customer record.']
    ],
    result: 'The deployed assistant handles customer lookups and prepares sales orders. Staff retain final approval and supervisors handle exceptions.'
  },
  {
    name: 'Obsidian Knowledge Search', slug: 'knowledge-search', figure: 'stale', code: 'vault-rag', codeNote: 'Earlier public engine. The production index is private.',
    origin: 'MagnifAI', who: 'MagnifAI, my own company',
    deep: ['Why nobody noticed', 'The search has two halves. Keyword matching still worked, so searches kept returning notes and the system looked healthy. Only the half that matches by meaning had failed.', 'The cause was a type mismatch: the insert step handled strings where the index needed numeric arrays. Matching the counts afterwards shows that no chunk is missing from the index. It doesn’t measure how well results are ranked.'],
    tags: ['Recovered', 'Knowledge systems', 'Hybrid RAG'],
    summary: 'Restored all 21,044 vectors after a silent index failure.',
    stack: 'Python, SQLite-vec, FTS5, Obsidian',
    problem: 'Keyword search still returned notes while the vector index had silently stopped returning useful results.',
    solution: 'I traced the failure to how the index stored vectors, rebuilt it and compared the vector count with the number of text chunks.',
    steps: [
      ['notebook-tabs', 'Notes', 'Split notes by heading and keep the links between related pages.'],
      ['binary', 'Vectors', 'Correct a mismatch between strings and numeric arrays in the vector insertion path.'],
      ['database', 'Index', 'Rebuild the index and compare the number of searchable vectors with the number of text chunks.'],
      ['search', 'Retrieve', 'Combine full-text matches, semantic similarity and linked notes into ranked results.']
    ],
    result: 'At recovery, 21,044 vectors matched 21,044 chunks. I also shortened the window for stale content from 10 minutes to 90 seconds.'
  },
  {
    name: 'Agent Fleet Operations', slug: 'agent-fleet', person: 2, personNote: 'A person signs in again',
    origin: 'US contract, 2026', who: 'Real estate consulting firm, USA', when: 'July to September 2026, contract', notes: 'https://github.com/Selrach84/dual-cli-harness/blob/main/docs/definition-of-done.md',
    deep: ['When the monitor was the problem', 'One health report showed six failures. I traced each one before touching anything. Two were bugs in the monitoring itself, so restarting everything red would have restarted two healthy services.', 'Two rules came out of failures like these. A check that can’t run reports “unknown”, never “unhealthy”. And a service only counts as connected when it returns real business data, because a logged-out session can still answer with a successful status and a login page.'],
    tags: ['Operated', 'Infrastructure', 'Monitoring'],
    summary: 'Health checks and recovery across 11 virtual machines.',
    stack: 'Linux, Bash, systemd, cron',
    problem: 'A running server could still have a broken integration or a scheduled job that had stopped doing useful work.',
    solution: 'I added recurring checks for the tools and schedules that agents depended on across the fleet.',
    steps: [
      ['server-cog', 'Inventory', 'Track the integration tools available to agents on each virtual machine.'],
      ['activity', 'Probe', 'Run scheduled checks against the actual commands and inspect their results.'],
      ['refresh-cw', 'Recover', 'Restart recurring schedules that have failed. A logged-out session waits for someone to sign in.'],
      ['check-check', 'Verify', 'Recheck the affected tool and separate warnings from failures that need attention.']
    ],
    result: 'I operated 11 virtual machines running 70 integration tools, with automated checks and self-healing schedules.'
  },
  {
    name: 'API Client Performance', slug: 'api-performance', figure: 'latency',
    origin: 'US contract, 2026', who: 'Real estate consulting firm, USA', when: 'July to September 2026, contract',
    deep: ['Where the time went', 'The command paid its startup cost on every call, and it was called again and again. One import was never used. Another was only needed on some paths, so I load it there.', 'The result is 20 times faster with no change to what the command does. The regression suite is how I know.'],
    tags: ['Measured', 'Developer tools', 'Latency'],
    summary: 'Cut one production command from 1,260 ms to 63 ms.',
    stack: 'Python, REST APIs, regression testing',
    problem: 'A command used in repeated API calls spent too much time starting up.',
    solution: 'I profiled the execution path, removed unused work and delayed imports until the command actually needed them.',
    steps: [
      ['timer', 'Baseline', 'Measure the original command and related operations.'],
      ['chart-column', 'Profile', 'Separate startup costs from the time spent doing useful work.'],
      ['code-xml', 'Optimize', 'Remove an unused import and lazy-load a dependency on the paths that need it.'],
      ['gauge', 'Retest', 'Repeat the timing check and run the regression suite.']
    ],
    result: 'The measured command ran in 63 ms, down from 1,260 ms. All 29 regression tests passed.'
  },
  {
    name: 'CRM Data Sync', slug: 'crm-sync',
    origin: 'US contract, 2026', who: 'Real estate consulting firm, USA', when: 'July to September 2026, contract', notes: 'https://github.com/Selrach84', notesLabel: 'Summary on my GitHub profile',
    deep: ['A clean sync can still mislead', 'On the same contract I found live deals being reported as closed. The CRM’s pipeline stages had been reused, so their internal IDs no longer matched their names, and the closed marker was wrong on the first four stages.', 'A record count would never have caught that. I switched the reporting tools to classify stages by name.'],
    tags: ['Verified', 'Real estate', 'API integration'],
    summary: 'Synced 12,971 records across 22 resources with zero errors.',
    stack: 'Follow Up Boss, OpenAPI, MCP',
    problem: 'The vendor specification had gaps that would carry through to any client generated from it.',
    solution: 'I repaired the specification, generated the client and added a missing operation by hand.',
    steps: [
      ['file-search', 'Inspect', 'Compare the OpenAPI definitions with the available operations.'],
      ['braces', 'Generate', 'Correct the spec and generate commands grouped by resource.'],
      ['cable', 'Connect', 'Expose selected operations through a 26-tool Model Context Protocol server.'],
      ['refresh-cw', 'Sync', 'Run a full synchronization and count records and errors.']
    ],
    result: 'The client covered 156 operations. The verified run synchronized 12,971 records across 22 resources with zero errors.'
  },
  {
    name: 'GoHighLevel MCP Server', slug: 'gohighlevel-mcp',
    origin: 'MagnifAI', who: 'MagnifAI, my own company',
    tags: ['Built', 'CRM', 'Agent tools'],
    summary: '58 tools for contacts, calendars, workflows and billing.',
    stack: 'GoHighLevel, OpenAPI, MCP',
    problem: 'Agents needed to work across multiple parts of the CRM, including booking and invoicing.',
    solution: 'I built a Model Context Protocol server around the GoHighLevel API so agents could call specific CRM operations.',
    steps: [
      ['book-open', 'API spec', 'Map the official API specification to the operations an agent needs.'],
      ['users', 'Contacts', 'Connect contact lookup and opportunity updates.'],
      ['calendar-check', 'Booking', 'Expose free-slot lookup and appointment creation.'],
      ['workflow', 'Workflows', 'Add workflow enrollment and invoice operations.']
    ],
    result: 'Agents can use 58 tools across contacts, opportunities, calendars, workflows and invoicing.'
  },
  {
    name: 'Sophie Sales Assistant', slug: 'sophie-sales-assistant', person: 3, personNote: 'I check the CRM before launch', notes: 'https://github.com/Selrach84/MagnifAI-Showcase/tree/main/projects/ghl-chatbot-sophie', notesLabel: 'Configuration and test notes on GitHub',
    origin: 'Australian contract, 2026', who: 'Property services firm, Australia', when: 'May to June 2026, contract',
    deep: ['What the chat tests missed', 'The 60 tests included attempts to talk Sophie past the qualification rules, and every one was routed correctly. Judged by its conversations, it was ready.', 'Then I opened the CRM, and the lead hadn’t been saved. A visitor could have had a good chat and never heard back. Sophie launched after a test lead came through with its contact details, tag and calendar booking in place.'],
    tags: ['Launched', 'Sales', 'Conversational AI'],
    summary: 'Launched after a CRM check caught what 60 chat tests missed.',
    stack: 'GoHighLevel, Conversation AI, calendars',
    problem: 'A sales assistant could hold a convincing conversation while failing to save the lead in the CRM.',
    solution: 'I tested the conversation routes and checked the resulting records separately before activation.',
    steps: [
      ['messages-square', 'Chat', 'Ask qualification questions before routing a prospect.'],
      ['route', 'Route', 'Apply the qualification rules and test attempts to bypass them.'],
      ['calendar-clock', 'Calendar', 'Check that the assistant can return actual calendar availability.'],
      ['database', 'Verify', 'Inspect the CRM to confirm that the conversation saved the expected records.']
    ],
    result: 'All 60 preview tests across 15 routing categories passed. A separate CRM check found that leads weren’t being saved, and Sophie launched once the records were verified.'
  },
  {
    name: 'Echo Meeting Notes', slug: 'echo', code: 'echo',
    origin: 'MagnifAI', who: 'MagnifAI, my own company',
    deep: ['Private, or labeled by speaker', 'Whisper runs inside the browser with no account, so the audio stays on the machine. It doesn’t separate speakers. Deepgram does, and streams live captions, but the audio goes to its servers.', 'I kept both and left the choice to the person recording. Summaries are optional too, because they send the transcript to Claude or GPT.'],
    tags: ['Built', 'Productivity', 'Transcription'],
    summary: 'Meeting audio becomes notes in Obsidian, with no bot in the call.',
    stack: 'Chrome MV3, macOS, Whisper, Obsidian',
    problem: 'Reviewing a recorded meeting meant replaying the call to find who said what.',
    solution: 'I built a local-first meeting tool with a browser extension, a native helper and a choice of summary models.',
    steps: [
      ['mic', 'Capture', 'Capture meeting audio with a Chrome extension and macOS helper.'],
      ['audio-lines', 'Transcribe', 'Run Whisper in the browser, or stream to Deepgram for live captions.'],
      ['users', 'Speakers', 'With Deepgram, label who is speaking. Local Whisper leaves speakers unlabeled.'],
      ['notebook-tabs', 'Export', 'Summarize the discussion and export it to Obsidian.']
    ],
    result: 'Echo saves a transcript and summary alongside existing notes. With Deepgram, the transcript also shows who said what.'
  },
  {
    name: 'ReceiptIQ', slug: 'receiptiq', code: 'receiptiq', person: 3, personNote: 'The client taps Save or Discard',
    origin: 'MagnifAI', who: 'MagnifAI, my own company',
    deep: ['Why I didn’t use OCR', 'A standard OCR toolkit needs about 2 GB of memory, and this had to run on a 1 GB server. OCR also returns loose text that you still have to turn into a merchant, a date and a total. A vision model returns those fields directly, and Python checks them. If the answer isn’t valid, the bot tries twice more, then asks for a clearer photo.', 'The duplicate check compares image files, so it catches a forwarded photo but not a second photo of the same receipt. The client still confirms each expense before it reaches the sheet.'],
    tags: ['Built', 'Finance operations', 'Vision AI'],
    summary: 'Turn a receipt photo into a spreadsheet row, once.',
    stack: 'Telegram, vision models, SQLite, Google Sheets',
    problem: 'Typing receipts into spreadsheets takes time, and forwarding the same photo twice can duplicate an expense.',
    solution: 'I built a Telegram bot that spots repeated photos, reads the receipt and asks the client before writing a row.',
    steps: [
      ['camera', 'Photo', 'Receive a receipt image from Telegram.'],
      ['database', 'Deduplicate', 'Check whether this exact image has been logged before.'],
      ['scan-line', 'Extract', 'Use a vision model to read the merchant, date, total and line items.'],
      ['table-2', 'Confirm', 'Show the client a summary. Saving it adds a row to their Google Sheet.']
    ],
    result: 'The pipeline runs in under 350 MB of memory on a 1 GB server and supports multiple vision providers.'
  },
  {
    name: 'Competitor Research Audit', slug: 'competitor-audit',
    origin: 'Australian contract, 2026', who: 'Property services firm, Australia', when: 'May to June 2026, contract',
    tags: ['Reviewed', 'Research', 'Source checks'],
    summary: '15 competitor profiles with an evidence trail for claims.',
    stack: 'Source verification, claim review, reporting',
    problem: 'A first pass missed direct competitors and treated some marketing claims as established facts.',
    solution: 'I added a discovery step and independent source checks before making recommendations.',
    steps: [
      ['search', 'Discover', 'Check the list for missing competitors before writing profiles.'],
      ['files', 'Sources', 'Look for two independent sources for material claims.'],
      ['list-checks', 'Assess', 'Record the evidence behind each claim and label unresolved findings.'],
      ['file-check-2', 'Report', 'Hold recommendations when a key fact fails verification.']
    ],
    result: 'The revised dossier covered 15 competitors. A source check also caught a finalist incorrectly described as an award winner.'
  },
  {
    name: 'Integration Test Harness', slug: 'integration-harness', code: 'dual-cli', origin: 'Open source', notes: 'https://github.com/Selrach84/dual-cli-harness',
    deep: ['Two names, one point of failure', 'A fallback is only useful if it fails differently from the thing it replaces. When two commands are copies of one program, they break together, and the fleet believes it has a backup it doesn’t have.', 'So the audit ignores names. It follows each command to the real file and compares a SHA-256 hash of the contents. It also scans the machine every time, because an old inventory listed 4 integrations where a live scan found 11.'],
    tags: ['Verified', 'Developer tools', 'Automation'],
    summary: 'One audit caught two command names pointing to the same tool.',
    stack: 'CLI automation, REST APIs, browser automation',
    problem: 'Counting command names overstated how many distinct integrations were available to agents.',
    solution: 'I built a shared check for API and browser tools that identifies duplicate implementations.',
    steps: [
      ['folder-search', 'Find', 'Inventory available commands.'],
      ['route', 'Route', 'Choose the API route first, with browser automation as a fallback.'],
      ['binary', 'Compare', 'Compare implementations to identify identical copies.'],
      ['clipboard-check', 'Audit', 'Report the number of distinct tools and flag duplicate names.']
    ],
    result: 'A verification run found 35 executable names backed by 34 distinct implementations.'
  }
]

export const services = [
  ['AI agents', 'LLM evaluation', 'I test how agents handle exceptions, measure false alarms and check the records they change.', 0],
  ['Operations', 'ERP automation', 'I connect email and chat to order records so staff can review drafts, answer questions and handle exceptions.', 1],
  ['Knowledge', 'Retrieval systems', 'I combine keyword search, embeddings and links between documents so teams can trace an answer back to its source.', 2],
  ['Infrastructure', 'Agent monitoring', 'I build scheduled checks that catch silent failures and verify recovery across agent deployments.', 3],
  ['Integration', 'CRM & API integration', 'I turn vendor specifications into tools for agents and operators, then check the data after a sync.', 5],
  ['Workflows', 'Document processing', 'I turn photos and documents into structured records and check for duplicates before they reach a spreadsheet.', 9]
]

// Public code with a screenshot. Descriptions follow the selected-projects README.
export const shots = [
  ['denzel-pos', 'pos', 'Denzel POS', 'Checkout and inventory that stay in step. Cancel a sale and the stock comes back.', 'Checkout screen with a coffee sale in progress', 1200, 762],
  ['barangay-hub', 'barangay', 'Barangay Services Hub', 'Residents request documents and track pickup, in Filipino or English.', 'Resident service menu in Filipino', 1200, 762],
  ['producer', 'producer', 'Producer', 'Turn a short brief into a storyboard, then export a reel.', 'Video timeline for a coffee launch reel', 1200, 750],
  ['botvox', 'botvox', 'BOTVOX', 'A seller inbox, order management and a visual chatbot flow editor, with demo data.', 'Chatbot flow editor with connected steps', 1200, 762],
  ['cardly', 'cardly', 'Cardly', 'Share a contact card by QR code or file, straight from the browser.', 'Sample digital business card with a QR code', 1200, 750]
]

// From the public résumé. The last item lists project slugs from that role.
export const career = [
  ['Building software', [
    ['2023 to now', 'Founder and principal engineer', 'MagnifAI', ['knowledge-search', 'gohighlevel-mcp', 'echo', 'receiptiq']],
    ['Jul to Sep 2026', 'AI systems engineer', 'Real estate consulting firm, USA. Contract.', ['qa-classifier', 'agent-fleet', 'api-performance', 'crm-sync']],
    ['May to Jun 2026', 'AI automation engineer', 'Property services firm, Australia. Contract.', ['sophie-sales-assistant', 'competitor-audit']]
  ]],
  ['Working with people', [
    ['Dec 2025 to Apr 2026', 'Senior client success manager', 'Media Marketing Cloud. Ran enterprise accounts and redesigned onboarding.', []],
    ['2018 to 2022', 'Success manager and training lead', 'Hitch Virtual Assistance. Wrote the training programs and operating procedures.', []],
    ['2015 to 2017', 'Team manager, delegate relations and sales training', 'PASA, Sydney.', []],
    ['2006 to 2014', 'Sales operations, corporate training, fraud operations and customer service', 'Options Group, Aegis and People Support.', []]
  ]]
]

export const skills = [
  ['Development', 'Python, JavaScript, Node.js, SQL, Bash'],
  ['AI and retrieval', 'LLM agents, model evaluation, RAG, SQLite-vec, FTS5'],
  ['Integration', 'REST, GraphQL, OpenAPI, MCP, OAuth 2.0, webhooks'],
  ['Automation', 'ERPNext, GoHighLevel, Zoho One, n8n, Make, Zapier'],
  ['Operations', 'Linux, Docker, systemd, cron, PostgreSQL']
]
