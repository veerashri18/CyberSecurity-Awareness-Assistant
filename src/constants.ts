import { Shield, Mail, Lock, UserCheck, AlertTriangle, CheckCircle2, XCircle, Info, ArrowRight, MousePointer2 } from 'lucide-react';

export interface ThreatInfo {
  id: string;
  name: string;
  icon: any;
  explanation: string;
  scenario: string;
  redFlags: string[];
  actions: string[];
  bestPractices: string[];
}

export const THREATS: ThreatInfo[] = [
  {
    id: 'phishing',
    name: 'Phishing',
    icon: Mail,
    explanation: 'Fake emails or messages designed to trick you into revealing sensitive information like passwords or clicking malicious links.',
    scenario: 'You receive an email from "IT Support" claiming your account will be deleted in 2 hours unless you "verify" your credentials by clicking a link.',
    redFlags: [
      'Sense of extreme urgency or threats',
      'Generic greetings (e.g., "Dear Customer")',
      'Suspicious sender address (e.g., support@it-company-security.com)',
      'Links that don\'t match the official website when hovered over'
    ],
    actions: [
      'Do not click any links or download attachments',
      'Report the email using the "Report Phishing" button',
      'Delete the email after reporting'
    ],
    bestPractices: [
      'Always hover over links to see the real destination',
      'Verify unusual requests via a different communication channel (e.g., call the person)',
      'Never provide passwords via email'
    ]
  },
  {
    id: 'passwords',
    name: 'Weak Passwords',
    icon: Lock,
    explanation: 'Using simple, easy-to-guess passwords or reusing the same password across multiple accounts.',
    scenario: 'An attacker uses a "brute force" tool to try thousands of common words and eventually guesses your password "Summer2023!".',
    redFlags: [
      'Using common words or names',
      'Passwords shorter than 12 characters',
      'Using the same password for work and personal accounts'
    ],
    actions: [
      'Change weak passwords immediately',
      'Enable Multi-Factor Authentication (MFA) everywhere',
      'Use a password manager to generate and store complex passwords'
    ],
    bestPractices: [
      'Use passphrases (e.g., "Purple-Elephant-Dancing-In-Rain!")',
      'Never share your passwords with anyone',
      'Update passwords if you suspect a breach'
    ]
  },
  {
    id: 'social-engineering',
    name: 'Social Engineering',
    icon: UserCheck,
    explanation: 'Psychological manipulation of people into performing actions or divulging confidential information.',
    scenario: 'Someone calls your desk claiming to be from the "Finance Department" and asks for your login details to "fix a payroll error."',
    redFlags: [
      'Requests for confidential info over the phone',
      'The caller is overly friendly or authoritative',
      'Requests to bypass standard security procedures'
    ],
    actions: [
      'Politely decline the request',
      'Ask for the caller\'s name and department, then verify with your manager',
      'Report the incident to security'
    ],
    bestPractices: [
      'Be skeptical of unsolicited requests for information',
      'Follow official company procedures for all data transfers',
      'Remember: IT will never ask for your password'
    ]
  }
];

export const SECURITY_TIPS = [
  "Lock your computer (Win+L) every time you step away from your desk.",
  "Never plug in unknown USB drives found in public areas.",
  "Keep your software and operating system updated to the latest versions.",
  "Be cautious of what you share on social media about your work.",
  "If it sounds too good to be true, it probably is a scam."
];
