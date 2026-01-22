# MetaCognixion Email/SMS Templates

These templates are designed to trigger GHL workflows. Configure in GoHighLevel under Automation > Workflows.

---

## 1. Emergency Confirmation

**Trigger:** Lead type = emergency + booking confirmed
**Send:** Immediately

### Email

**Subject:** 🚨 MetaCognixion Emergency Assessment Confirmed - {{appointment_time}}

**Body:**
```
{{first_name}},

Your emergency assessment with MetaCognixion is confirmed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📅 DATE & TIME
{{appointment_date}} at {{appointment_time}} EST

📍 MEETING LINK
{{meet_link}}

Add to calendar: {{calendar_link}}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

WHAT TO PREPARE:
• Access to your codebase/systems (we'll request securely)
• Brief timeline of what happened
• Current deadline or pressure points
• Any documentation you have available

WHAT TO EXPECT:
Our senior technical lead will assess your situation and provide:
• Honest evaluation of recovery options
• Realistic timeline for stabilization
• Resource requirements and next steps
• No-obligation recommendations

NEED TO REACH US SOONER?
Emergency Line: (888) 555-META
Email: emergency@metacognixion.com

We understand the pressure you're under. We're here to help.

—
MetaCognixion
Global Execution. American Command.
Florida HQ | metacognixion.com
```

### SMS

```
MetaCognixion Emergency Assessment confirmed for {{appointment_date}} {{appointment_time}} EST. 
Join: {{meet_link}}
Questions? (888) 555-META
```

---

## 2. Government Briefing Confirmation

**Trigger:** Lead type = government + booking confirmed
**Send:** Immediately

### Email

**Subject:** MetaCognixion Government Briefing Confirmed - {{appointment_date}}

**Body:**
```
{{first_name}},

Thank you for scheduling a government briefing with MetaCognixion.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📅 DATE & TIME
{{appointment_date}} at {{appointment_time}} EST

📍 MEETING LINK
{{meet_link}}

⏱️ DURATION
45 minutes

Add to calendar: {{calendar_link}}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

BRIEFING AGENDA:
1. Understanding your agency's technology requirements
2. MetaCognixion capabilities overview
3. Relevant past performance discussion
4. Security posture and compliance approach
5. Engagement model options
6. Questions and next steps

MATERIALS WE CAN PROVIDE:
• Capabilities brief (PDF)
• Past performance summaries
• Security practice documentation
• Engagement model options

If you have specific compliance requirements or documentation needs, 
please reply to this email and we'll prepare accordingly.

CONTACT:
Government Services: government@metacognixion.com
Phone: (888) 555-META ext. 1

We look forward to discussing how MetaCognixion can support your mission.

—
MetaCognixion
Global Execution. American Command.
Florida HQ | metacognixion.com
```

### SMS

```
MetaCognixion Gov Briefing confirmed: {{appointment_date}} {{appointment_time}} EST.
Join: {{meet_link}}
Contact: government@metacognixion.com
```

---

## 3. Standard Discovery Confirmation

**Trigger:** Lead type = standard + booking confirmed
**Send:** Immediately

### Email

**Subject:** MetaCognixion Discovery Call Confirmed - Let's Build Something Great

**Body:**
```
Hi {{first_name}},

Your discovery call with MetaCognixion is confirmed!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📅 DATE & TIME
{{appointment_date}} at {{appointment_time}} EST

📍 MEETING LINK
{{meet_link}}

⏱️ DURATION
30 minutes

Add to calendar: {{calendar_link}}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

WHAT WE'LL COVER:
• Your project vision and requirements
• Technical approach and architecture considerations
• Timeline and resource planning
• How MetaCognixion can help you succeed

HELPFUL TO HAVE READY:
• Overview of what you're trying to build
• Any existing documentation or mockups
• Timeline expectations
• Budget range (helps us scope appropriately)

No pressure, no hard sell. This is about understanding if we're 
the right fit for your project.

NEED TO RESCHEDULE?
Reply to this email or call (888) 555-META

Looking forward to learning about your project!

—
MetaCognixion
Global Execution. American Command.
Florida HQ | metacognixion.com
```

### SMS

```
MetaCognixion Discovery Call confirmed: {{appointment_date}} {{appointment_time}} EST.
Join: {{meet_link}}
See you there! 🚀
```

---

## 4. No-Booking Lead Follow-up

**Trigger:** Lead submitted without booking
**Send:** 30 minutes after submission

### Email

**Subject:** {{first_name}}, we received your inquiry - next steps

**Body:**
```
Hi {{first_name}},

Thank you for reaching out to MetaCognixion. We've received your inquiry 
about {{service_interest}}.

WHAT HAPPENS NEXT:
Our team will review your submission and reach out within 24 hours 
(often much sooner) to discuss your project.

{{#if lead_type == 'emergency'}}
GIVEN THE URGENCY:
We've flagged your inquiry for immediate attention. If you need to 
speak with someone now, call our emergency line: (888) 555-META

{{/if}}
PREFER TO SCHEDULE NOW?
Skip the back-and-forth and book a time that works for you:
→ {{booking_link}}

YOUR SUBMISSION SUMMARY:
• Services: {{service_interest}}
• Timeline: {{timeline}}
• Project: {{project_summary_short}}

We're looking forward to learning more about your project.

—
MetaCognixion
Global Execution. American Command.
Florida HQ | metacognixion.com
```

---

## 5. Reminder - 24 Hours Before

**Trigger:** 24 hours before appointment
**Send:** Automated

### Email

**Subject:** Reminder: MetaCognixion call tomorrow at {{appointment_time}} EST

**Body:**
```
Hi {{first_name}},

Just a reminder about your upcoming call with MetaCognixion.

📅 Tomorrow, {{appointment_date}} at {{appointment_time}} EST
📍 {{meet_link}}

{{#if lead_type == 'emergency'}}
Remember to have system access and documentation ready if possible.
{{else}}
Having project details or documentation ready helps us make the most of our time.
{{/if}}

Need to reschedule? Reply to this email.

See you tomorrow!

—
MetaCognixion
```

### SMS

```
Reminder: MetaCognixion call tomorrow {{appointment_time}} EST.
Join: {{meet_link}}
```

---

## 6. Reminder - 1 Hour Before

**Trigger:** 1 hour before appointment
**Send:** Automated

### SMS Only

```
MetaCognixion call in 1 hour ({{appointment_time}} EST).
Join: {{meet_link}}
```

---

## GHL Workflow Configuration

### Workflow: Emergency Lead Processing

```
Trigger: Contact Tag Added = "lead_type:emergency"

Actions:
1. Wait 0 seconds
2. Send Email: Emergency Confirmation
3. Send SMS: Emergency Confirmation
4. Internal Notification to Team
5. Add to Emergency Pipeline Stage

If No Booking:
1. Wait 15 minutes
2. Send Email: No-Booking Follow-up (Emergency variant)
3. Wait 2 hours
4. Internal Alert: Emergency lead not booked
```

### Workflow: Government Lead Processing

```
Trigger: Contact Tag Added = "lead_type:government"

Actions:
1. Wait 0 seconds
2. Send Email: Government Briefing Confirmation
3. Send SMS: Government Briefing Confirmation
4. Add to Government Pipeline Stage

If No Booking:
1. Wait 30 minutes
2. Send Email: No-Booking Follow-up
3. Wait 24 hours
4. Send Email: Government follow-up #2
```

### Workflow: Standard Lead Processing

```
Trigger: Contact Tag Added = "lead_type:standard"

Actions:
1. Wait 0 seconds
2. Send Email: Discovery Confirmation
3. Send SMS: Discovery Confirmation
4. Add to Discovery Pipeline Stage

If No Booking:
1. Wait 30 minutes
2. Send Email: No-Booking Follow-up
3. Wait 48 hours
4. Send Email: Standard follow-up #2
```

### Workflow: Appointment Reminders

```
Trigger: Appointment in 24 hours

Actions:
1. Send Email: 24-Hour Reminder
2. Send SMS: 24-Hour Reminder

Trigger: Appointment in 1 hour

Actions:
1. Send SMS: 1-Hour Reminder
```
