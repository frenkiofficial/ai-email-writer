// Built by @frenkiofficial — https://github.com/frenkiofficial
const EMAIL_DATA = {
  purposes: [
    { id: "follow-up", label: "Follow-up", hint: "Check in after a call, meeting or previous email." },
    { id: "introduction", label: "Introduction", hint: "Introduce yourself or your business to someone new." },
    { id: "apology", label: "Apology", hint: "Say sorry and explain how you will make it right." },
    { id: "promotion", label: "Promotion", hint: "Announce a launch, offer or piece of news." },
    { id: "thank-you", label: "Thank you", hint: "Thank someone for their time, help or support." },
    { id: "job-application", label: "Job application", hint: "Apply for a role and show why you fit." },
    { id: "meeting-request", label: "Meeting request", hint: "Ask for a short call or meeting." },
    { id: "quote-proposal", label: "Quote / Proposal", hint: "Send pricing and a proposal after a discussion." }
  ],
  tones: [
    { id: "formal", label: "Formal" },
    { id: "friendly", label: "Friendly" },
    { id: "persuasive", label: "Persuasive" },
    { id: "direct", label: "Short & direct" }
  ],
  lengths: [
    { id: "short", label: "Short" },
    { id: "medium", label: "Medium" },
    { id: "detailed", label: "Detailed" }
  ],
  greetings: {
    formal: ["Dear {recipient},", "Dear {recipient},"],
    friendly: ["Hi {recipient},", "Hello {recipient},"],
    persuasive: ["Hi {recipient},", "Hello {recipient},"],
    direct: ["Hi {recipient},"]
  },
  openings: {
    "follow-up": {
      formal: [
        "I am writing to follow up on our recent conversation, and to make sure nothing has slipped through the cracks.",
        "Thank you for your time earlier. I wanted to follow up on the points we discussed and outline the next steps."
      ],
      friendly: [
        "Just following up on our last chat — I wanted to check in and see where things stand on your side.",
        "Great speaking with you recently. I wanted to circle back on what we discussed and keep the momentum going."
      ],
      persuasive: [
        "I wanted to follow up, because the opportunity we discussed could make a real difference for your team — and the timing is good right now.",
        "Following up on our conversation: the points we covered line up closely with what you are working on, and I would love to move this forward with you."
      ],
      direct: [
        "Quick follow-up on our last conversation.",
        "Following up — here is where things stand and what I need from you."
      ]
    },
    "introduction": {
      formal: [
        "Allow me to introduce myself. My name is {sender}, and I work as a {role}. I am reaching out because I believe there may be a useful connection between our work.",
        "I hope you do not mind the direct introduction. I am {sender}, a {role}, and I would like to explore whether we can work together."
      ],
      friendly: [
        "Hi, I am {sender} — I work as a {role}. I came across your work and thought it was worth reaching out.",
        "Let me introduce myself: I am {sender}, a {role}, and I would love to connect."
      ],
      persuasive: [
        "I am {sender}, a {role}. I reached out because I see a clear way I can help you get a result you have been aiming for.",
        "My name is {sender}, and I help teams like yours as a {role}. I spotted an opportunity for you that I think is worth a short conversation."
      ],
      direct: [
        "I am {sender}, a {role}. Here is why I am writing.",
        "Quick intro: I am {sender}, a {role}, and I think we should talk."
      ]
    },
    "apology": {
      formal: [
        "I am writing to apologise sincerely for what happened, and to take full responsibility for the inconvenience it caused.",
        "Please accept my sincere apologies for the recent issue. I understand the disruption it caused, and I take it seriously."
      ],
      friendly: [
        "I am really sorry about what happened — I know it caused you hassle, and I want to make it right.",
        "First of all, I owe you an apology. What happened was not good enough, and I understand your frustration."
      ],
      persuasive: [
        "I am sorry for what happened, and I want to show you — not just tell you — how we will fix it and earn your trust back.",
        "I owe you an apology, and I also owe you a fix. Here is exactly what I am doing about it."
      ],
      direct: [
        "I am sorry — here is what went wrong and what I am doing to fix it.",
        "Apologies for the issue. Here is the fix, in brief."
      ]
    },
    "promotion": {
      formal: [
        "I am pleased to share something that may be of interest to you, and I wanted you to hear about it before it is widely available.",
        "We are launching something new, and I wanted to give you an early look before the public announcement."
      ],
      friendly: [
        "I have got something exciting to share with you — and I think you will like it.",
        "Big news on our side, and you are one of the first to hear about it."
      ],
      persuasive: [
        "This is worth your attention: what we are launching solves a problem I know you deal with, and early access comes with a real advantage.",
        "Imagine getting this before everyone else — that is exactly what I am offering you today."
      ],
      direct: [
        "Here is what is new, what it costs, and why it matters.",
        "Quick update: we just launched something you should know about."
      ]
    },
    "thank-you": {
      formal: [
        "Thank you for your time, your support, and the trust you placed in us. I wanted to put that in writing.",
        "I am writing to express my sincere thanks for everything you have done."
      ],
      friendly: [
        "Thank you so much — I really appreciate it, and I wanted you to know.",
        "Just a quick note to say thank you. It genuinely meant a lot."
      ],
      persuasive: [
        "Thank you — and I want you to know your support is already making a difference. Here is what it made possible.",
        "Thank you for believing in us. Your support is the reason we can keep doing this work, and I want to show you the impact."
      ],
      direct: [
        "Thank you — short, sincere, and meant.",
        "Thanks for your help. It made a real difference."
      ]
    },
    "job-application": {
      formal: [
        "I am writing to apply for the position you advertised, and to express my strong interest in joining your team.",
        "Please accept this email as my application for the role. I believe my background is a strong match for what you are looking for."
      ],
      friendly: [
        "I was excited to see your opening — I would love to be part of your team, and I think I would be a great fit.",
        "I am reaching out because your job post caught my eye, and honestly, it sounds like a role I would love."
      ],
      persuasive: [
        "I am applying for your open role, and I want to show you why I am the person who will move the needle for your team.",
        "Your opening is exactly the kind of challenge I do best. Let me show you what I can bring to the role."
      ],
      direct: [
        "I am applying for the role. Here is why I fit, in brief.",
        "Applying for the position — my experience matches what you need."
      ]
    },
    "meeting-request": {
      formal: [
        "I would like to request a meeting with you to discuss a matter I believe deserves your attention.",
        "I am writing to ask for a short meeting at a time that suits you, to go over something I think you will find valuable."
      ],
      friendly: [
        "Would you be up for a quick call sometime this week? I would love to pick your brain on something.",
        "I would love to grab 15 minutes with you — I think a short chat would be really useful for both of us."
      ],
      persuasive: [
        "A 15-minute meeting could save you hours later — I have something concrete to show you, and I would love your take on it.",
        "I am asking for 20 minutes of your time because I believe what I have to share will be worth it."
      ],
      direct: [
        "Can we meet for 15 minutes this week? Here is what it is about.",
        "Requesting a short meeting — agenda and timing below."
      ]
    },
    "quote-proposal": {
      formal: [
        "Thank you for considering us. Please find below our proposal and quotation for the work you described.",
        "Following our discussion, I am pleased to share a formal proposal and quotation for your consideration."
      ],
      friendly: [
        "Thanks for chatting with me about this — here is the proposal and quote we talked about.",
        "As promised, here is the quote and a quick rundown of what is included."
      ],
      persuasive: [
        "Here is the proposal — and I think you will see the value clearly once you look at what is included for the price.",
        "This proposal is built around one thing: getting you the best outcome for the investment. Here is how."
      ],
      direct: [
        "Here is the quote and what is included. No fluff — just the numbers.",
        "Proposal and pricing below. Let me know what you think."
      ]
    }
  },
  subjectTemplates: {
    "follow-up": [
      "Following up: {point0}",
      "Quick follow-up on our conversation",
      "Next steps — following up with you",
      "Checking in: {point0}"
    ],
    "introduction": [
      "Introduction from {sender}",
      "Hello from {sender} — let's connect",
      "A quick introduction",
      "{sender} — {role}"
    ],
    "apology": [
      "My sincere apologies",
      "Sorry about this — and how I'm fixing it",
      "An apology, and a plan to make it right",
      "Regarding what happened — my apologies"
    ],
    "promotion": [
      "Something new I think you'll love",
      "Early access: {offer}",
      "Just launched: {offer}",
      "A special offer for you"
    ],
    "thank-you": [
      "Thank you!",
      "A quick thank you",
      "Grateful — thank you",
      "Thank you for your support"
    ],
    "job-application": [
      "Application: {role} — {sender}",
      "Applying for the role — {sender}",
      "{sender} — application for the position",
      "My application for your team"
    ],
    "meeting-request": [
      "Can we meet this week?",
      "Request for a short meeting",
      "15 minutes this week?",
      "Meeting request — {point0}"
    ],
    "quote-proposal": [
      "Your quote is ready",
      "Proposal & pricing — {point0}",
      "Quotation for your review",
      "Your proposal from {sender}"
    ]
  },
  ctas: {
    "follow-up": [
      "Would you be open to a quick call this week to go over the next steps?",
      "If it helps, I can send a short summary of where things stand — just say the word."
    ],
    "introduction": [
      "Would you be open to a brief introductory call next week?",
      "If you are open to it, I would love to hear more about what you are working on."
    ],
    "apology": [
      "Please let me know if there is anything else I can do to make this right.",
      "I would welcome the chance to discuss this with you directly if that helps."
    ],
    "promotion": [
      "You can take a look here, and I am happy to answer any questions.",
      "If you would like early access, just reply to this email and I will set it up for you."
    ],
    "thank-you": [
      "I would love to stay in touch — please reach out any time.",
      "If there is ever anything I can do for you in return, do not hesitate to ask."
    ],
    "job-application": [
      "I would welcome the chance to discuss my application in an interview.",
      "I have attached my resume for your review and would love to hear from you."
    ],
    "meeting-request": [
      "Please let me know a time that works for you — I am flexible.",
      "I have included a few time slots below. Just pick the one that suits you best."
    ],
    "quote-proposal": [
      "If the proposal looks good, reply and I will get everything started.",
      "I am happy to walk you through the details on a short call if that helps."
    ]
  },
  closings: {
    formal: ["Kind regards,", "Best regards,", "Yours sincerely,"],
    friendly: ["Warm regards,", "Best wishes,", "Thanks again,"],
    persuasive: ["Looking forward to hearing from you,", "I look forward to your reply,", "Warm regards — I hope we can make this happen,"],
    direct: ["Best,", "Thanks,", "Regards,"]
  },
  offerLines: {
    formal: "I would like to propose the following next step: {offer}.",
    friendly: "Here is what I would love to do next: {offer}.",
    persuasive: "Here is the easiest next step — and it is a good one: {offer}.",
    direct: "Next step: {offer}."
  },
  pointsIntro: {
    medium: "Here are the key points:",
    detailed: "Here is the detail behind it:"
  },
  example: {
    purpose: "follow-up",
    tone: "friendly",
    length: "medium",
    recipient: "Sarah",
    senderName: "Alex Morgan",
    senderRole: "Account Manager at Northwind",
    points: "Our demo last Tuesday went really well\nYour team asked about onboarding timelines\nThe pilot could start as early as next Monday",
    offer: "a 20-minute call on Thursday to lock in the pilot start date"
  }
};
