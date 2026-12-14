export const SUMMARY = [
  "Junior Web Application Penetration Tester and Information Systems graduate specializing in web application penetration testing, API security, vulnerability assessment, and AI-assisted security automation.",
  "Completed a 90-hour professional penetration testing internship, solved 100 PortSwigger Web Security Academy labs, including 12 Expert labs, and independently researched and reported authentication and authorization vulnerabilities.",
];
export const ROLES = ["Web Pentesting", "Bug Bounty", "API Security", "AI Security Automation"];
export const LEVELS = [
  ["Apprentice", 29],
  ["Practitioner", 59],
  ["Expert", 12],
];

export const PIPELINES = [
  {
    name: "Recon & Triage",
    steps: [
      ["$ katana -u https://app.example.test -jc -o urls.txt", "[+] 214 URLs collected"],
      [
        "$ ffuf -u https://app.example.test/api/FUZZ -w api.txt -mc 200,401,403",
        "[+] /api/v1/auth  /api/v1/users  /api/v1/invite",
      ],
      [
        "$ python triage.py urls.txt --classifier llm",
        "[HIGH] /api/v1/auth/otp/verify\n[HIGH] /api/v1/auth/reset\n[MED]  /api/v1/invite/accept",
      ],
      ["$ cat queue.txt", "[+] 3 auth routes queued for manual testing"],
    ],
  },
  {
    name: "JWT & AuthZ Audit",
    steps: [
      ["$ python jwt_audit.py --token sample.jwt", "[i] header alg=HS256, claim role=user"],
      [
        "$ python jwt_audit.py --test alg-none --tamper role=admin",
        "[!] unsigned token returned 200 — verify manually",
      ],
      [
        "$ python diff_responses.py login_a.http login_b.http",
        "[!] response discrepancy: possible account enumeration",
      ],
      [
        "$ python otp_limit.py --attempts 20 --own-account",
        "[!] no 429 after 20 attempts — rate-limit anomaly",
      ],
    ],
  },
  {
    name: "Advisory Generator",
    steps: [
      [
        "$ python advisory.py --finding finding.json",
        "[+] root cause draft: server does not enforce signature check",
      ],
      ["$ python redact.py draft.md", "[+] redacted: host, emails, tokens, IDs → <REDACTED>"],
      ["$ python advisory.py --format report", "[+] summary · steps · impact · remediation"],
      ["$ echo 'human review'", "[i] draft held for manual review before disclosure"],
    ],
  },
];

export const EXPERIENCE = [
  [
    "Penetration Testing Intern",
    "Edrak For AI, Tips Hindawi",
    "September 2026 – November 2026",
    "Completed a 90-hour professional penetration testing internship covering Linux, networking, cryptography, reconnaissance, web security, network security, and API security, plus a final practical project.",
  ],
  [
    "Bug Bounty Hunter",
    "Independent — HackerOne",
    "Independent",
    "Independently tested web applications using Burp Suite and reconnaissance tools and reported vulnerabilities accurately. Duplicate outcomes are documented transparently; no financial rewards are claimed.",
  ],
  [
    "IT Intern",
    "Suez Steel Co.",
    "July 2026 – August 2026",
    "Worked with biometric attendance devices, Kaspersky antivirus, and hardware troubleshooting.",
  ],
];

export const CASES = [
  [
    "NileCare Security Assessment",
    "Final project — school and medical services app",
    ["1 Critical", "2 High", "2 Medium"],
    [
      "Admin account takeover via password reset/change flaw",
      "Stored XSS in reviews and booking notes",
      "Token exfiltration through the XSS",
      "Null Origin / Referer accepted",
      "Missing server-side input validation",
    ],
    "Tested with Burp Suite Professional, with remediation recommendations for each area.",
    "https://github.com/atefkha436-cmd/nilecare-security-assessment",
  ],
  [
    "Authentication Bypass Chain",
    "Web sales / CRM platform",
    ["2 Critical", "1 High", "1 Medium"],
    [
      "Password-reset OTP misrouting",
      "Invite-flow lockout bypass",
      "Registration OTP bypass",
      "Login response discrepancy",
    ],
    "First three remediated by the vendor. Sanitized write-up published.",
    "https://github.com/atefkha436-cmd/auth-bypass-chain-writeup",
  ],
  [
    "JWT Signature Verification Bypass",
    "Public program",
    ["Informative", "Under re-review"],
    ["Researched alg:none tokens", "Tested tampered claims"],
    "Reported, and listed accurately as Informative while under re-review.",
  ],
  [
    "AI & Python Recon Automation",
    "Personal scripts",
    ["Python", "AI-assisted"],
    ["Target enumeration", "AI-assisted HTTP response triage"],
    "Speeds up recon and prioritisation; findings are verified manually.",
  ],
];

export const CERTS = [
  [
    "pentest",
    "Professional Penetration Testing Internship",
    "Edrak For AI, Tips Hindawi",
    "90 Hours — November 2026",
  ],
  ["cloud", "Cloud Security", "National Telecommunication Institute (NTI)", "60 Hours — 2026"],
  ["humavolve", "Penetration Testing Bootcamp", "Humavolve", "September 2026"],
  ["php", "Full Stack Web Development using PHP", "NTI", "90 Technical Hours — Score 89%"],
];

export const SKILLS = [
  [
    "Web Application Security",
    [
      "Web Application Penetration Testing",
      "API Security Testing",
      "Vulnerability Assessment",
      "OWASP Top 10",
      "SQL Injection",
      "Cross-Site Scripting (XSS)",
      "CSRF",
      "SSRF",
      "Broken Access Control",
      "Authentication Testing",
      "Authorization Testing",
      "JWT Attacks",
      "OTP Bypass",
      "Account Takeover",
      "HTTP Request Manipulation",
    ],
  ],
  [
    "Security Tools & AI Automation",
    [
      "Burp Suite (Repeater, Intruder, Collaborator)",
      "OWASP ZAP",
      "Nmap",
      "Wireshark",
      "Metasploit",
      "ffuf",
      "katana",
      "Gobuster",
      "dirsearch",
      "AI-Assisted Recon & Triage Workflows",
    ],
  ],
  [
    "Systems & Fundamentals",
    [
      "Linux",
      "Kali Linux",
      "Docker",
      "Git",
      "GitHub",
      "Computer Networks",
      "Cryptography",
      "Python for Security Automation",
    ],
  ],
];
