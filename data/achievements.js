/* Seed data for the achievement log.
   Edit through admin.html — it writes this file for you. */

window.ACHIEVEMENT_DATA = {
  "profile": {
    "name": "Nurul Hasnaa' Binti Marmin",
    "headline": "Final-year BIT (Hons) Artificial Intelligence · Universiti Malaysia Kelantan",
    "bio": "I build small systems that put machine learning where people can actually reach it — a phone camera that names a banana, a complaint portal that sorts itself. This page is the running record: awards, certificates, competitions and academic milestones, kept as they happen rather than reconstructed the week before an interview.",
    "photo": "",
    "facts": [
      { "label": "Degree", "value": "BIT (Hons) — AI" },
      { "label": "CGPA", "value": "3.53" },
      { "label": "University", "value": "Universiti Malaysia Kelantan" },
      { "label": "Based in", "value": "Sabah, Malaysia" },
      { "label": "Next", "value": "Internship, Feb–Jul 2027" }
    ],
    "links": [
      { "label": "GitHub", "url": "https://github.com/nhsnaa" },
      { "label": "LinkedIn", "url": "https://linkedin.com/in/nurul-hasnaa-binti-marmin" }
    ]
  },
  "achievements": [
    {
      "id": "lion-lair-2026",
      "date": "2026-11-20",
      "category": "Award",
      "title": "1st Place & Best Project — Lion's Lair 2026",
      "description": "Won the overall competition and the Best Project award with an AI-powered legal assistant capstone. I led system architecture: full-stack development, database schema, backend logic, the complete SDLC documentation, and a System Usability Scale evaluation with real users.",
      "image": "",
      "tags": ["Lion's Lair", "UMK", "AI legal assistant", "Full-stack"]
    },
    {
      "id": "fyp-bananaid",
      "date": "2026-10-01",
      "category": "Academic",
      "title": "Final Year Project — BananaID",
      "description": "A mobile-based AI system for identifying selected Malaysian banana varieties. ResNet50 fine-tuned in Python, converted to TensorFlow Lite for on-device inference: 91.48% test accuracy and 100% top-3 across six classes on a 176-image held-out set, at 76.6 ms mean latency.",
      "image": "",
      "tags": ["Computer vision", "TensorFlow Lite", "Flutter", "FYP"]
    },
    {
      "id": "complaint-portal",
      "date": "2026-12-01",
      "category": "Project",
      "title": "Community Complaint Portal — shipped",
      "description": "Shipped a complaint and status-tracking portal with automatic AI categorisation, an admin panel for assigning officers, duplicate-report detection and resident notifications. Built during a smart-community training programme as participant P01.",
      "image": "",
      "tags": ["JavaScript", "AI classification", "n8n", "Admin panel"]
    }
  ]
};
