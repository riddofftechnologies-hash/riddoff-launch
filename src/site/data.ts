export const products = [
  {
    id: "rabos",
    name: "RABOS",
    category: "Autonomous Business OS",
    status: "Demo available",
    line: "From enquiry to delivery.",
    desc: "Connect your showroom, warehouse and workshop. Ask RABOS about an order, check the records behind the answer and decide what happens next.",
    cta: "Request a demo",
    example: "A hotel lounge order",
    steps: [
      [
        "Quote",
        "The showroom quotes twelve cobalt lounge chairs at ₹7,500 each.",
        "₹90,000",
      ],
      [
        "Plan",
        "The team reserves eight available chairs and sends the balance to the workshop.",
        "4 to build",
      ],
      [
        "Dispatch",
        "After the workshop confirms the final four, the team schedules one delivery for the hotel.",
        "Friday",
      ],
    ],
  },
  {
    id: "ice",
    name: "ICE",
    category: "AI agent platform",
    status: "Pilot enquiries",
    line: "One request, across your tools.",
    desc: "Connect the apps your team already uses. Ask an agent to find information, check the source and bring decisions back to you.",
    cta: "Discuss a pilot",
    example: "Find an available trainer",
    steps: [
      [
        "Ask",
        "A member wants a strength session after work on Thursday.",
        "After 6 pm",
      ],
      [
        "Look up",
        "An authorised agent checks availability and returns the matching session.",
        "7 pm slot",
      ],
      [
        "Review",
        "The member can inspect the result. Booking would need a separate action.",
        "No booking made",
      ],
    ],
  },
  {
    id: "control",
    name: "Riddoff Control",
    category: "AI workforce coordination",
    status: "In development",
    line: "A release you can review.",
    desc: "Coordinate software work across specialist agents called Dots. Check what changed, inspect the test results and keep release approval with a person.",
    cta: "Ask about staged access",
    example: "A missing invoice total",
    steps: [
      [
        "Support",
        "A support Dot turns a report about a missing total into a reproducible issue.",
        "Issue recorded",
      ],
      [
        "Engineering",
        "An engineering Dot proposes a fix and prepares a test case for review.",
        "Tests attached",
      ],
      [
        "Founder",
        "A person reviews the patch and test results before deciding whether to release.",
        "Approval needed",
      ],
    ],
  },
  {
    id: "mvbyond",
    name: "MVBYOND",
    category: "Fitness & community",
    status: "UAE pilot",
    line: "Find people to move with.",
    desc: "Discover a local class, coach or club. Trainers and gym teams can coordinate sessions and memberships on the same platform.",
    cta: "Ask about early access",
    example: "A morning in Dubai",
    steps: [
      [
        "Explore",
        "Choose calisthenics and look for a beginner group near you.",
        "Dubai",
      ],
      [
        "Compare",
        "Read the session description and check the coach, time and meeting point.",
        "Saturday · 8 am",
      ],
      [
        "Connect",
        "Ask the organiser about the first session before making plans.",
        "Enquiry ready",
      ],
    ],
  },
];

export const modules = [
  {
    id: "sales",
    name: "Sales",
    line: "From showroom visit to signed order.",
    desc: "Keep the chosen finish, quoted price and promised delivery date together as a showroom enquiry becomes an order for the warehouse.",
    example: "The cobalt lounge chair",
    steps: [
      [
        "Choose a finish",
        "The buyer selects cobalt upholstery for a hotel lounge.",
        "12 chairs",
      ],
      [
        "Prepare the quote",
        "The salesperson quotes ₹7,500 per chair for the full set.",
        "₹90,000",
      ],
      [
        "Confirm the order",
        "The buyer accepts the quote and requests a single delivery on Friday.",
        "Friday",
      ],
    ],
    related: "inventory",
  },
  {
    id: "crm",
    name: "CRM",
    line: "Pick up the last conversation.",
    desc: "Give the next salesperson the original enquiry, the buyer’s preferences and the follow-up time, even when the conversation moves from Instagram to the showroom.",
    example: "A hotel lounge enquiry",
    steps: [
      [
        "Capture the brief",
        "A hotel buyer asks about seating for the lobby in an Instagram message.",
        "12 seats",
      ],
      [
        "Narrow the choice",
        "The buyer asks to compare cobalt and slate upholstery in daylight.",
        "2 swatches",
      ],
      [
        "Book a visit",
        "The sales team sets aside both swatches for a Tuesday showroom visit.",
        "Tue, 10 am",
      ],
    ],
    related: "sales",
  },
  {
    id: "procurement",
    name: "Procurement",
    line: "Catch a short delivery at receipt.",
    desc: "Compare the purchase order, warehouse count and supplier bill before approving payment. Keep the missing quantity visible until the supplier makes it good.",
    example: "The missing chair frame",
    steps: [
      [
        "Order frames",
        "The buyer orders four oak frames at ₹2,000 each for the workshop.",
        "₹8,000",
      ],
      [
        "Count the delivery",
        "Receiving records three frames against the order for four.",
        "3 received",
      ],
      [
        "Flag the bill",
        "The supplier billed all four frames. The buyer flags the difference for review.",
        "₹2,000 gap",
      ],
    ],
    related: "task",
  },
  {
    id: "inventory",
    name: "Inventory",
    line: "How many can we promise?",
    desc: "Check stock across locations, subtract existing reservations and see how many units the workshop must supply before sales commits to a delivery date.",
    example: "Twelve chairs for Friday",
    steps: [
      [
        "Count stock",
        "The warehouse holds ten finished cobalt chairs.",
        "10 on hand",
      ],
      [
        "Check reservations",
        "Two chairs already belong to another order, leaving eight available.",
        "8 available",
      ],
      [
        "Calculate the gap",
        "The hotel needs twelve chairs, so the workshop must build four more.",
        "4 to build",
      ],
    ],
    related: "manufacturing",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    line: "Follow a batch across the workshop.",
    desc: "Turn a stock shortage into a work order, specify the materials for each chair and record the quality check before releasing the batch.",
    example: "Four made-to-order chairs",
    steps: [
      [
        "Plan the batch",
        "The workshop opens a work order for the balance of the hotel order.",
        "4 chairs",
      ],
      [
        "Cut the fabric",
        "Each oak frame needs three metres of cobalt fabric for upholstery.",
        "12 metres",
      ],
      [
        "Release to stock",
        "All four chairs pass inspection and join the eight already reserved for the hotel.",
        "12 ready",
      ],
    ],
    related: "fleet",
  },
  {
    id: "accounts",
    name: "Accounts",
    line: "What’s left to collect?",
    desc: "Follow an invoice from the first deposit to the final bank match. See what the customer still owes after each payment.",
    example: "The hotel’s two payments",
    steps: [
      [
        "Issue the invoice",
        "The invoice covers twelve chairs at ₹7,500 each.",
        "₹90,000",
      ],
      [
        "Apply the deposit",
        "A ₹30,000 payment reduces the outstanding balance.",
        "₹60,000 due",
      ],
      [
        "Match the transfer",
        "The remaining ₹60,000 arrives after delivery and matches the open invoice.",
        "₹0 due",
      ],
    ],
    related: "reports",
  },
  {
    id: "reports",
    name: "Reports",
    line: "Read the margin behind an order.",
    desc: "Open a sale, inspect the cost used in the report and see how the gross profit changes when the final supplier bill arrives.",
    example: "The lounge order’s gross profit",
    steps: [
      [
        "Open the sale",
        "Twelve chairs sold for ₹7,500 each, before tax.",
        "₹90,000",
      ],
      [
        "View the estimate",
        "Estimated costs of ₹54,000 leave ₹36,000 in gross profit.",
        "40% margin",
      ],
      [
        "Check final cost",
        "Confirmed costs of ₹60,000 leave ₹30,000 in gross profit.",
        "33.3% margin",
      ],
    ],
    related: "intelligence",
  },
  {
    id: "hr-payroll",
    name: "HR & Payroll",
    line: "Check the hours behind a payslip.",
    desc: "Follow a late workshop shift from the original time entry through a supervisor’s review to the extra hours included in the pay run.",
    example: "The Thursday upholstery shift",
    steps: [
      [
        "Open the roster",
        "The upholstery team has an eight-hour shift on Thursday.",
        "8 hours",
      ],
      [
        "Review the entry",
        "The time record shows ten working hours for one upholsterer.",
        "10 hours",
      ],
      [
        "Approve overtime",
        "The supervisor confirms the two additional hours for the next pay run.",
        "2 extra hours",
      ],
    ],
    related: "task",
  },
  {
    id: "task",
    name: "Tasks",
    line: "Give the missing frame an owner.",
    desc: "Assign the supplier follow-up to one person, set a deadline and keep the original receipt attached until the warehouse confirms delivery.",
    example: "One frame still outstanding",
    steps: [
      [
        "Assign the shortage",
        "The receiving team asks the buyer to trace the missing oak frame.",
        "1 frame",
      ],
      [
        "Set a deadline",
        "The buyer arranges delivery before the workshop starts cutting fabric.",
        "Wed, 9 am",
      ],
      [
        "Confirm receipt",
        "The warehouse records the final frame and attaches the receipt to the task.",
        "4 of 4",
      ],
    ],
    related: "manufacturing",
  },
  {
    id: "fleet",
    name: "Fleet",
    status: "Concept",
    line: "Will the order fit in one van?",
    desc: "This concept lets dispatchers compare cargo dimensions and payload, then review a proposed loading plan before assigning a vehicle to the delivery.",
    example: "One hotel delivery",
    steps: [
      [
        "Weigh the order",
        "Each of the twelve packed chairs weighs 20 kg.",
        "240 kg",
      ],
      [
        "Check payload",
        "The selected van has 700 kg of available payload before loading.",
        "460 kg left",
      ],
      [
        "Check the floor",
        "Twelve 60 × 70 cm cartons fit a 190 × 300 cm clear floor in one layer.",
        "3 × 4 cartons",
      ],
    ],
    related: "inventory",
  },
  {
    id: "intelligence",
    name: "Intelligence",
    status: "Concept",
    line: "Why did the margin fall?",
    desc: "This concept traces a change in gross profit back to a supplier bill, explains the difference and leaves the next action for a person to approve.",
    example: "The cobalt fabric adjustment",
    steps: [
      [
        "Spot the change",
        "Gross profit on the hotel order fell from ₹36,000 to ₹30,000.",
        "−₹6,000",
      ],
      [
        "Trace the cost",
        "The final bill adds ₹500 for premium upholstery on each of twelve chairs.",
        "+₹500 each",
      ],
      [
        "Review the action",
        "The buyer can approve a proposed price review before the next quote.",
        "1 review",
      ],
    ],
    related: "reports",
  },
];

export const services = [
  {
    id: "automation",
    name: "AI & automation",
    art: "control",
    line: "Cut the repeat work.",
    desc: "Pick one recurring task. We map the inputs, design the agent’s permissions and define the point where a person takes over.",
    challenge: "A support inbox fills with requests for the same order update.",
    deliverable:
      "A working triage flow, a review queue and a set of test cases.",
    validation:
      "Route a representative batch and check corrections with the team.",
    related: "ice",
  },
  {
    id: "software",
    name: "Web & mobile development",
    art: "studypro",
    line: "Build around a real task.",
    desc: "We design and build web platforms and mobile apps for staff, customers and the people who support them.",
    challenge:
      "Applicants keep calling the admissions desk to check which documents are missing.",
    deliverable:
      "A shared application record, document checklist and staff workspace.",
    validation:
      "Test a complete application with a counsellor and a prospective student.",
    related: "studypro",
  },
  {
    id: "erp",
    name: "Business software implementation",
    art: "rabos",
    line: "Move your operations into RABOS.",
    desc: "We map the way orders, stock and money move through your business, then plan the records and training needed for the switch.",
    challenge:
      "A new warehouse has to open while the old stock system is still in use.",
    deliverable:
      "A field map, trial import, opening balances and a cutover checklist.",
    validation:
      "Reconcile stock by location and review discrepancies with warehouse leads before switching.",
    related: "inventory",
  },
  {
    id: "data",
    name: "Data & analytics",
    art: "chair",
    line: "See what changed.",
    desc: "We bring operational data into reports teams can check, from the headline number to the record that changed it.",
    challenge:
      "Two sales reports give different margin figures for the same week.",
    deliverable:
      "A metric definition, source map and report with transaction-level detail.",
    validation:
      "Reconcile known orders and document the treatment of missing costs.",
    related: "reports",
  },
  {
    id: "spatial",
    name: "3D websites & experiences",
    art: "tower",
    line: "Step inside the project.",
    desc: "We design interactive property and product experiences that let people move from an overview to the details they care about.",
    challenge:
      "A buyer wants to understand how a unit faces the water before arranging a visit.",
    deliverable:
      "A guided camera path, material views and an enquiry linked to the selected unit.",
    validation:
      "Test touch navigation, loading time and the still-image alternative on a phone.",
    related: "tower",
  },
  {
    id: "cloud",
    name: "Cloud & integrations",
    art: "ice",
    line: "Connect the systems you keep.",
    desc: "We plan the APIs, data flows and deployment environments that keep a custom application connected to your existing tools.",
    challenge:
      "A stock update reaches the store but fails to reach the online catalogue.",
    deliverable:
      "An integration map, retry rules and a way to inspect failed updates.",
    validation:
      "Rehearse an outage and check that the same record can be retried safely.",
    related: "platforms",
  },
];

export const studies = [
  {
    id: "studypro",
    name: "StudyPro CRM",
    category: "Education admissions",
    line: "What’s holding up this application?",
    desc: "Follow a university application from the first enquiry to a missing transcript, then see how a counsellor plans the next call.",
    challenge:
      "An admissions team can see that a student has applied. The harder question is why the application has stalled. A transcript request sits in a chat while the follow-up date lives in a different spreadsheet.",
    approach:
      "Start with the admissions board and open the student record in context. A document checklist makes the missing transcript visible. The counsellor can then plan a call around one precise request and record who will follow up.",
    steps: [
      ["Enquiry", "Open a new enquiry for the September intake.", "September"],
      [
        "Documents",
        "Check the file and flag the missing transcript.",
        "1 missing",
      ],
      [
        "Follow-up",
        "Plan a call to explain which document to send.",
        "Tue · 10 am",
      ],
    ],
  },
  {
    id: "chaiqr",
    name: "ChaiQR",
    category: "Restaurant ordering",
    line: "Two chais for table seven",
    desc: "A table code opens a café menu on the guest’s phone. Follow the same order from the first tap to the kitchen queue.",
    challenge:
      "At a busy café, a guest wants to know whether the kitchen received an order. The cashier needs to know which table to charge. Both questions depend on keeping the table number attached to the order.",
    approach:
      "The QR code identifies the table before the guest chooses a drink. A short cart review confirms quantities. Once the order reaches the kitchen, the guest can follow its status while staff keep the table open for settlement.",
    steps: [
      [
        "Scan",
        "Scan the code and check the table number above the menu.",
        "Table 7",
      ],
      ["Order", "Add two masala chais and confirm the order.", "2 × chai"],
      [
        "Track",
        "Watch the status change when the kitchen starts the order.",
        "Preparing",
      ],
    ],
  },
  {
    id: "etrp",
    name: "ETRP",
    category: "Emergency coordination simulation",
    line: "One incident across three teams",
    desc: "Explore a simulated handover in the Emergency Trauma Response Platform, from a dispatcher’s map to the receiving hospital’s view of an incoming unit.",
    challenge:
      "A dispatcher, a field crew and a hospital each need a different view of the same incident. Repeating updates over separate channels makes it difficult to tell which unit is assigned and what information has already reached the receiving team.",
    approach:
      "The simulation follows a single incident number across a command map, a field screen and a hospital resource directory. Each view highlights a distinct task, from assigning a unit to checking the status of a handover notice.",
    steps: [
      ["Dispatch", "Open the sample incident on the command map.", "Case 042"],
      [
        "Field crew",
        "Check which response unit is attached to the incident.",
        "Unit 03",
      ],
      [
        "Handover",
        "Preview the incoming unit notice on the hospital screen.",
        "Case 042",
      ],
    ],
  },
  {
    id: "fouru",
    name: "4u",
    category: "Experience gifting concept",
    line: "Give the gift, leave the date open",
    desc: "Choose an experience for a friend and leave the date open. This marketplace concept separates the gift from the booking.",
    challenge:
      "A sender knows a friend would enjoy a spa session, but has no idea which Saturday they are free. The provider still needs a way to identify the gift and connect it to an appointment.",
    approach:
      "Separate choosing the experience from scheduling it. The sender browses a service, checks what it includes and adds a message. The recipient opens the gift and chooses a suitable time with the provider.",
    steps: [
      [
        "Choose",
        "Select a one-hour experience from the catalogue.",
        "60 minutes",
      ],
      [
        "Personalise",
        "Add a birthday message to the digital gift.",
        "Birthday",
      ],
      [
        "Redeem",
        "Switch to the recipient’s view and choose a time.",
        "Sat · 2 pm",
      ],
    ],
  },
  {
    id: "tower",
    name: "Dubai tower",
    category: "3D property tour concept",
    line: "From the skyline to the kitchen",
    desc: "In this proposed property website, a buyer could explore a Dubai tower, step inside a sample apartment and compare finishes before making an enquiry.",
    challenge:
      "A buyer sees an exterior rendering, downloads a floor plan and opens a separate finishes brochure. It takes imagination to connect the apartment’s position in the tower with the kitchen they might actually live in.",
    approach:
      "The proposed tour would move from a rotating tower to a selected floor and an apartment interior. A material switch would keep the camera still for comparison. The enquiry would carry the chosen unit and finish into the buyer’s brief.",
    steps: [
      ["Tower", "Select a floor on the illustrated tower.", "Level 18"],
      [
        "Apartment",
        "Open a sample two-bedroom unit and enter the kitchen.",
        "Unit 1804",
      ],
      [
        "Finishes",
        "Compare oak and walnut, then keep oak in the enquiry.",
        "Light oak",
      ],
    ],
  },
];

export const sectors = [
  {
    id: "retail",
    name: "Retail & distribution",
    art: "chair",
    line: "Is the item actually available?",
    challenge:
      "A customer asks for twelve chairs. Sales sees ten on hand, but two are reserved for another order.",
    desc: "Check committed stock before quoting, then send the shortfall to purchasing.",
    related: ["inventory", "procurement", "erp"],
  },
  {
    id: "factory",
    name: "Manufacturing companies",
    art: "rabos",
    line: "Can we make it at this price?",
    challenge:
      "A change to a window frame affects the aluminium cut list, the material cost and the promise made to the buyer.",
    desc: "Carry the revision through the design, bill of materials and quotation before production begins.",
    related: ["manufacturing", "reports", "erp"],
  },
  {
    id: "professional",
    name: "Service businesses",
    art: "studio",
    line: "Who owns the next call?",
    challenge:
      "A client requests an estimate after speaking with two different people. Each has only half the conversation.",
    desc: "Collect the activity on one customer record, assign the estimate and schedule the next call.",
    related: ["crm", "task", "automation"],
  },
  {
    id: "fitness",
    name: "Fitness & wellness",
    art: "club",
    line: "How does a member find a class?",
    challenge:
      "An independent coach wants to reach new members. A club manager needs to organise room capacity and staff schedules.",
    desc: "Explore the same session from the member, trainer and club perspectives in MVBYOND.",
    related: ["mvbyond", "software", "automation"],
  },
  {
    id: "education",
    name: "Education",
    art: "studypro",
    line: "What is holding up the application?",
    challenge:
      "An admissions counsellor receives documents through multiple channels while students wait for an update.",
    desc: "Put the applicant, checklist and next conversation together in a single review.",
    related: ["studypro", "crm", "software"],
  },
  {
    id: "hospitality",
    name: "Hospitality & dining",
    art: "chaiqr",
    line: "Which table placed the order?",
    challenge:
      "A guest wants to adjust an order at a busy café while the team tracks several tables.",
    desc: "Tie a digital menu to the table and keep order status visible to staff.",
    related: ["chaiqr", "automation", "software"],
  },
  {
    id: "property",
    name: "Real estate",
    art: "tower",
    line: "Which unit has the better view?",
    challenge:
      "A prospect comparing apartments from overseas has only a floor plan and a list of finishes.",
    desc: "Connect the tower view to the selected unit, material choices and an enquiry for the sales team.",
    related: ["tower", "spatial", "crm"],
  },
];

export const shots = [
  ["crm-workflow-builder", "CRM workflow builder"],
  ["manufacturing-design-editor", "Manufacturing design editor"],
  ["manufacturing-quotations", "Quotations"],
  ["manufacturing-production-orders", "Production orders"],
  ["manufacturing-reports", "Costing report"],
  ["rabos-home-config", "Dashboard setup"],
];

export const challenges = [
  [
    "Stock and sales disagree",
    "Check what the showroom can promise after accounting for stock already committed.",
    "inventory",
    "retail",
  ],
  [
    "A design change delays the quote",
    "Follow one specification from the drawing to the materials and revised price.",
    "manufacturing",
    "factory",
  ],
  [
    "Follow-ups get lost",
    "Give each enquiry a clear owner, a due date and a shared record.",
    "crm",
    "professional",
  ],
  [
    "Too much work waits on the founder",
    "See how specialist agents could assemble the evidence a founder needs.",
    "control",
    "automation",
  ],
  [
    "A release is waiting for sign-off",
    "Review the change, supporting tests and outstanding risks before acting.",
    "control",
    "platforms",
  ],
  [
    "Staff retype the same information",
    "Start with one handoff and define which application owns each field.",
    "cloud",
    "ice",
  ],
  [
    "Members need a better booking experience",
    "Follow the same class from discovery to staff check-in with MVBYOND.",
    "fitness",
    "mvbyond",
  ],
];

export const courses = [
  {
    id: "ai-dropshipping-empire",
    name: "AI Dropshipping Empire",
    category: "E-commerce & Retail",
    hours: 14,
    weeks: 0,
    syllabus: [
      "Data scraping with Python",
      "AI pricing engine",
      "Multi-platform APIs",
      "Real-time monitoring dashboard",
    ],
    desc: "Create a product research and pricing prototype using a sample catalogue. Review proposed listings before publishing.",
    img: "/courses/fp1.webp",
  },
  {
    id: "ai-underwriting-engine",
    name: "AI Underwriting Engine",
    category: "Fintech & Banking",
    hours: 14,
    weeks: 0,
    syllabus: [
      "PDF parsing",
      "Bureau APIs",
      "Risk modeling",
      "Compliance checks",
    ],
    desc: "Extract figures from sample application documents and check a model’s output against a human review checklist.",
    img: "/courses/fp2.webp",
  },
  {
    id: "ai-patient-triage-system",
    name: "AI Patient Triage System",
    category: "Healthcare & Biotech",
    hours: 14,
    weeks: 0,
    syllabus: [
      "Medical NLP",
      "Clinical data",
      "Risk scoring",
      "HIPAA compliance",
    ],
    desc: "Use synthetic notes to study classification errors and escalation to a human reviewer in a classroom simulation.",
    img: "/courses/fp3.webp",
  },
  {
    id: "ai-contract-analyzer",
    name: "AI Contract Analyzer",
    category: "Legal Tech",
    hours: 14,
    weeks: 0,
    syllabus: [
      "Document parsing",
      "Legal entity recognition",
      "Risk patterns",
      "Integration APIs",
    ],
    desc: "Build a clause finder that links each extracted term to its source for a reviewer to check.",
    img: "/courses/fp4.webp",
  },
  {
    id: "ai-carbon-footprint-tracker",
    name: "AI Carbon Footprint Tracker",
    category: "Climate & Sustainability",
    hours: 14,
    weeks: 0,
    syllabus: [
      "Supply chain data",
      "Emission factors",
      "Scope 1-3 tracking",
      "Reporting standards",
    ],
    desc: "Map example supplier data to emissions factors and record which inputs are estimates.",
    img: "/courses/fp5.webp",
  },
  {
    id: "ai-quality-inspector",
    name: "AI Quality Inspector",
    category: "Manufacturing",
    hours: 14,
    weeks: 0,
    syllabus: [
      "Object detection",
      "Real-time processing",
      "Edge deployment",
      "Model optimization",
    ],
    desc: "Train an image classifier on example product defects and compare missed faults with false alarms.",
    img: "/courses/fp6.webp",
  },
  {
    id: "ai-fundamentals-bootcamp",
    name: "AI Fundamentals Bootcamp",
    category: "Foundations",
    hours: 16,
    weeks: 4,
    syllabus: [
      "LLM architectures",
      "Embeddings & vectors",
      "Fine-tuning techniques",
      "API integrations",
    ],
    desc: "Build a small language model application, compare prompts and investigate how embeddings change search results.",
    img: "/courses/fp7.webp",
  },
  {
    id: "rag-systems-masterclass",
    name: "RAG Systems Masterclass",
    category: "LLM & RAG",
    hours: 12,
    weeks: 3,
    syllabus: [
      "Vector databases",
      "Chunking strategies",
      "Semantic search",
      "Evaluation metrics",
    ],
    desc: "Index a document collection, retrieve relevant passages and evaluate whether the answers cite the right evidence.",
    img: "/courses/fp8.webp",
  },
  {
    id: "ai-agents-orchestration",
    name: "AI Agents & Orchestration",
    category: "Agents & Orchestration",
    hours: 14,
    weeks: 4,
    syllabus: [
      "ReAct framework",
      "Tool calling",
      "Agent communication",
      "Monitoring agents",
    ],
    desc: "Connect a model to tools, route a task between agents and build a recovery path when a tool fails.",
    img: "/courses/fp9.webp",
  },
  {
    id: "computer-vision-production",
    name: "Computer Vision for Production",
    category: "Computer Vision",
    hours: 18,
    weeks: 5,
    syllabus: [
      "Object detection",
      "Segmentation",
      "Model compression",
      "Deployment options",
    ],
    desc: "Move a detector from labelled images to a deployment exercise with a measured latency budget.",
    img: "/courses/fp10.webp",
  },
  {
    id: "mlops-model-deployment",
    name: "MLOps & Model Deployment",
    category: "MLOps & Deployment",
    hours: 16,
    weeks: 4,
    syllabus: [
      "Docker & containers",
      "Kubernetes basics",
      "Model serving",
      "CI/CD for ML",
    ],
    desc: "Package a model, deploy it to a test environment and set up monitoring for changes in performance.",
    img: "/courses/fp11.webp",
  },
  {
    id: "ai-ecommerce-search-recommendations",
    name: "AI for E-commerce: Search & Recommendations",
    category: "Industry Applications",
    hours: 10,
    weeks: 3,
    syllabus: [
      "Semantic search",
      "Collaborative filtering",
      "Content-based recommendations",
      "Pricing algorithms",
    ],
    desc: "Build a catalogue search and compare semantic results with recommendations based on browsing patterns.",
    img: "/courses/fp12.webp",
  },
];
