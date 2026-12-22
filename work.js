export const projects = [
  {
    name: 'Two-Agent QA Classifier', tags: ['Evaluated', 'Property operations', 'LLM evaluation'],
    summary: '99.4% accuracy on 1,581 hand-reviewed notes.',
    stack: 'LLM agents, PostgreSQL, model evaluation',
    problem: 'A keyword search treated “no leak found” as a leak. After enough false alarms, operators stopped trusting the flags.',
    solution: 'I built two agents that check what happened, when it happened and whether anyone resolved the issue.',
    steps: [
      ['file-text', 'Job notes', 'Read the full maintenance note so a single word can’t trigger an alert on its own.'],
      ['brain-circuit', 'Classify', 'Check for negation, past events and completed repairs before classifying an issue as open.'],
      ['clipboard-check', 'Review', 'Compare model decisions with human judgments and review every disagreement.'],
      ['database', 'Report', 'Save results in PostgreSQL, alert operators and assemble a daily digest.']
    ],
    result: 'On 1,581 hand-adjudicated notes, the classifier achieved 99.4% note-level accuracy and 98.2% precision on flagged issues.'
  },
  {
    name: 'ERP Order Assistant', tags: ['Deployed', 'Customer service', 'Order intake'],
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
    name: 'Obsidian Knowledge Search', tags: ['Recovered', 'Knowledge systems', 'Hybrid RAG'],
    summary: 'Restored all 21,044 vectors after a silent index failure.',
    stack: 'Python, SQLite-vec, FTS5, Obsidian',
    problem: 'Keyword search still returned notes while the vector index had silently stopped returning useful results.',
    solution: 'I traced the failure to how the index stored vectors, rebuilt it and checked every chunk against the recovered index.',
    steps: [
      ['notebook-tabs', 'Notes', 'Split notes by heading and keep the links between related pages.'],
      ['binary', 'Vectors', 'Correct a mismatch between strings and numeric arrays in the vector insertion path.'],
      ['database', 'Index', 'Rebuild the index and compare the number of searchable vectors with the number of text chunks.'],
      ['search', 'Retrieve', 'Combine full-text matches, semantic similarity and linked notes into ranked results.']
    ],
    result: 'At recovery, 21,044 vectors matched 21,044 chunks. I also shortened the window for stale content from 10 minutes to 90 seconds.'
  },
  {
    name: 'Agent Fleet Operations', tags: ['Operated', 'Infrastructure', 'Monitoring'],
    summary: 'Health checks and recovery across 11 virtual machines.',
    stack: 'Linux, Bash, systemd, cron',
    problem: 'A running server could still have a broken integration or a scheduled job that had stopped doing useful work.',
    solution: 'I added recurring checks for the tools and schedules that agents depended on across the fleet.',
    steps: [
      ['server-cog', 'Inventory', 'Track the integration tools available to agents on each virtual machine.'],
      ['activity', 'Probe', 'Run scheduled checks against the actual commands and inspect their results.'],
      ['refresh-cw', 'Recover', 'Apply recovery routines to recurring schedule failures.'],
      ['check-check', 'Verify', 'Recheck the affected tool and separate warnings from failures that need attention.']
    ],
    result: 'I operated 11 virtual machines running 70 integration tools, with automated checks and self-healing schedules.'
  },
  {
    name: 'API Client Performance', tags: ['Measured', 'Developer tools', 'Latency'],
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
    name: 'CRM Data Sync', tags: ['Verified', 'Real estate', 'API integration'],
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
    name: 'GoHighLevel MCP Server', tags: ['Built', 'CRM', 'Agent tools'],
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
    result: 'The server exposes 58 tools through a common interface for agent applications.'
  },
  {
    name: 'Sophie Sales Assistant', tags: ['Pre-launch', 'Sales', 'Conversational AI'],
    summary: 'Passed 60 routing tests. A CRM check caught a launch blocker.',
    stack: 'GoHighLevel, Conversation AI, calendars',
    problem: 'A sales assistant could hold a convincing conversation while failing to save the lead in the CRM.',
    solution: 'I tested the conversation routes and checked the resulting records separately before activation.',
    steps: [
      ['messages-square', 'Chat', 'Ask qualification questions before routing a prospect.'],
      ['route', 'Route', 'Apply the qualification rules and test attempts to bypass them.'],
      ['calendar-clock', 'Calendar', 'Check that the assistant can return actual calendar availability.'],
      ['database', 'Verify', 'Inspect the CRM to confirm that the conversation saved the expected records.']
    ],
    result: 'All 60 preview tests across 15 routing categories passed. I held deployment when the separate CRM persistence check failed.'
  },
  {
    name: 'Echo Meeting Notes', tags: ['Built', 'Productivity', 'Transcription'],
    summary: 'From meeting audio to speaker-labeled notes in Obsidian.',
    stack: 'Chrome MV3, macOS, Whisper, Obsidian',
    problem: 'Reviewing a recorded meeting meant replaying the call to find who said what.',
    solution: 'I built a local-first meeting tool with a browser extension, a native helper and a choice of summary models.',
    steps: [
      ['mic', 'Capture', 'Capture meeting audio with a Chrome extension and macOS helper.'],
      ['audio-lines', 'Transcribe', 'Transcribe the recording with a Whisper fallback.'],
      ['users', 'Speakers', 'Separate speakers so the transcript keeps conversational context.'],
      ['notebook-tabs', 'Export', 'Summarize the discussion and export it to Obsidian.']
    ],
    result: 'Echo produces a speaker-labeled transcript and summary that can be saved alongside existing notes.'
  },
  {
    name: 'ReceiptIQ', tags: ['Built', 'Finance operations', 'Vision AI'],
    summary: 'Turn a receipt photo into a spreadsheet row, once.',
    stack: 'Telegram, vision models, SQLite, Google Sheets',
    problem: 'Typing receipts into spreadsheets takes time, and forwarding the same photo twice can duplicate an expense.',
    solution: 'I built a Telegram intake flow that reads receipts and checks for duplicates before writing a row.',
    steps: [
      ['camera', 'Photo', 'Receive a receipt image from Telegram.'],
      ['scan-line', 'Extract', 'Use a vision model to extract structured expense fields.'],
      ['database', 'Deduplicate', 'Check SQLite for a previous submission.'],
      ['table-2', 'Sheets', 'Route each new expense to the correct Google Sheet.']
    ],
    result: 'The pipeline runs in under 350 MB of memory on a 1 GB server and supports multiple vision providers.'
  },
  {
    name: 'Competitor Research Audit', tags: ['Reviewed', 'Research', 'Source checks'],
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
    name: 'Integration Test Harness', tags: ['Verified', 'Developer tools', 'Automation'],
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
