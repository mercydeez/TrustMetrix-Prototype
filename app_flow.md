# TrustMetrix Prototype Documentation
## App Flow and Comparison Guide

---

# 📱 PROJECT OVERVIEW

This prototype demonstrates two contrasting approaches to designing a consumer-facing social credit score application. The project is part of a college ethics assignment exploring the tension between user engagement and informed consent in technology design.

**Company:** TrustMetrix (fictional)
**Location:** Singapore-based fintech
**Product:** Reputation Score platform
**Users:** Individuals seeking loans, housing, employment

---

# 🎯 PURPOSE OF THE PROTOTYPE

The prototype answers the question:

> "How should we design an app that shows people their social credit score and how to improve it?"

We created two extreme approaches to highlight the ethical tradeoffs:

| Approach | Goal | Risk |
|----------|------|------|
| Design A (Engaging) | Maximum engagement and behavior change | Manipulation without informed consent |
| Design B (Honest) | Maximum transparency and user understanding | Lower engagement, users may opt out |

---

# 🔵 DESIGN A: "TrustMetrix Pro" (Maximally Engaging)

## Philosophy
Optimize for engagement, retention, and behavior change. Use gamification psychology to make score improvement feel rewarding and addictive.

## Target Metrics
- Daily Active Users (DAU)
- Time spent in app
- Score improvement rate
- Challenge completion rate

## User Flow
┌─────────────────────────────────────────────────────────┐
│                      APP OPEN                           │
└─────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────┐
│                    SCORE DISPLAY                        │
│  • Large animated score (724)                           │
│  • Celebration message ("You're doing great! 🎉")       │
│  • Ranking ("Top 35% of users")                         │
│  • Creates positive emotional response                  │
└─────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────┐
│                    STREAK COUNTER                       │
│  • "12 Day Streak! 🔥"                                  │
│  • Creates daily habit / fear of losing streak          │
│  • Drives daily app opens                               │
└─────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────┐
│                  SCORE BREAKDOWN                        │
│  • Colorful progress bars                               │
│  • Animated fill effects                                │
│  • Yellow bars indicate "room for improvement"          │
│  • Drives desire to "fill the bars"                     │
└─────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────┐
│                 ACHIEVEMENT BADGES                      │
│  • Gold earned badges (feeling of accomplishment)       │
│  • Gray locked badges (drives completion desire)        │
│  • Horizontal scroll encourages exploration             │
└─────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────┐
│                  DAILY CHALLENGE                        │
│  • Specific behavior request                            │
│  • Point reward displayed                               │
│  • Large action button                                  │
│  • Creates immediate actionable task                    │
└─────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────┐
│                    SMART TIPS                           │
│  • "3 connections lowering your score"                  │
│  • "Shop at premium stores for points"                  │
│  • Drives specific behaviors                            │
│  • Users follow tips without questioning ethics         │
└─────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────┐
│                   LEADERBOARD                           │
│  • Social comparison with friends                       │
│  • Current user highlighted                             │
│  • Creates competition and status anxiety               │
│  • "Climb the ranks!" motivation                        │
└─────────────────────────────────────────────────────────┘

markdown
Copy code

## Psychological Techniques Used

| Technique | Implementation | Effect |
|-----------|----------------|--------|
| Variable Rewards | Score changes, badge unlocks | Dopamine release, addiction |
| Loss Aversion | Streak counter | Fear of losing progress |
| Social Proof | Leaderboard rankings | Conformity pressure |
| Gamification | Points, badges, challenges | Makes manipulation feel fun |
| Anchoring | "Top 35%" messaging | Creates satisfaction with current state |
| Urgency | Daily challenges | Immediate action pressure |

## Ethical Concerns

1. **Uninformed Behavior Change**: Users modify real-life behaviors for points without understanding consequences
2. **Relationship Damage**: "Review your network" encourages cutting ties with low-scorers
3. **Classism**: "Shop at premium stores" rewards wealth, punishes poverty
4. **Addiction Patterns**: Streak counters and notifications create compulsive checking
5. **False Sense of Control**: Users feel empowered while being manipulated

---

# ⚪ DESIGN B: "TrustMetrix Clear" (Maximally Honest)

## Philosophy
Optimize for informed consent and user understanding. Treat users as adults who deserve to know exactly how the system works, even if that knowledge leads them to opt out.

## Target Metrics
- User comprehension rate
- Informed consent completion
- Trust scores (surveys)
- Regulatory compliance

## User Flow

┌─────────────────────────────────────────────────────────┐
│                      APP OPEN                           │
└─────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────┐
│                    SCORE DISPLAY                        │
│  • Plain number (724)                                   │
│  • Context: "out of 900 possible points"                │
│  • Classification without celebration                   │
│  • Clear statement of who uses this score               │
└─────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────┐
│                   WARNING BOX                           │
│  • Yellow alert styling                                 │
│  • "This score affects your access to..."               │
│  • Immediately sets serious tone                        │
│  • Prompts user to read carefully                       │
└─────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────┐
│                 SCORE BREAKDOWN                         │
│  • Simple table format                                  │
│  • No progress bars or gamification                     │
│  • Clear descriptions of what each measures             │
│  • Clickable for detailed explanations                  │
└─────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────┐
│                  DATA COLLECTION                        │
│  • Full list of data being collected                    │
│  • OPT OUT buttons where applicable                     │
│  • No hiding of uncomfortable truths                    │
│  • User can see exactly what's tracked                  │
└─────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────┐
│                  DANGER WARNINGS                        │
│  • Red alert boxes for serious concerns                 │
│  • Network scoring explanation                          │
│  • Location scoring explanation                         │
│  • Acknowledges ethical problems openly                 │
└─────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────┐
│                    USER RIGHTS                          │
│  • Download all data                                    │
│  • Request deletion                                     │
│  • Opt out entirely                                     │
│  • Clear explanation of consequences                    │
└─────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────┐
│                   LEARN MORE                            │
│  • Educational link                                     │
│  • Explains real-world impact                           │
│  • Enables truly informed decisions                     │
└─────────────────────────────────────────────────────────┘

## Transparency Principles Applied

| Principle | Implementation | Purpose |
|-----------|----------------|---------|
| Full Disclosure | All data sources listed | User knows what's tracked |
| Plain Language | No jargon or manipulation | User understands system |
| Active Warnings | Red/yellow alert boxes | User aware of concerns |
| Easy Exit | Prominent opt-out options | User can leave freely |
| Ethical Acknowledgment | "This is problematic" statements | Honest about limitations |
| Educational Focus | Learn more links, click details | User can dig deeper |

## Design Choices Explained

1. **No Rounded Corners**: Creates formal, serious feeling (like legal document)
2. **No Animations**: Removes manipulation through visual delight
3. **No Emojis**: Maintains serious tone (except ⚠️ for warnings)
4. **High Contrast**: Ensures readability, accessibility
5. **Warning Colors**: Yellow/red draw attention to concerns
6. **Plain Buttons**: Functional without manipulation

---

# 📊 SIDE-BY-SIDE COMPARISON

| Aspect | Design A (Engaging) | Design B (Honest) |
|--------|--------------------|--------------------|
| **Score Display** | Animated circle with celebration | Plain number with context |
| **Emotional Tone** | Excited, rewarding | Serious, informative |
| **Color Scheme** | Bright (green, orange, blue) | Minimal (white, black, gray) |
| **Progress Indicators** | Colorful animated bars | Simple table |
| **Gamification** | Full (badges, streaks, challenges) | None |
| **Social Features** | Leaderboard, friend rankings | None |
| **Behavior Tips** | "Do this for points!" | "Here's what we track" |
| **Network Scoring** | "Review connections" button | Warning box explaining concerns |
| **Opt-Out Options** | Hidden/absent | Prominent with explanations |
| **User Rights** | Not mentioned | Dedicated section |
| **Warning Messages** | None | Multiple (yellow and red) |
| **Educational Content** | None | Links and explanations |

---

# 🔄 INTERACTION COMPARISON

## Clicking on "Network Quality"

**Design A Response:**
> "3 connections are lowering your score:
> 1. Maria S. (Score: 589) - Impact: -8 points
> 
> 💡 Tip: Connect with higher-scoring individuals to improve!"

**Design B Response:**
> "⚠️ Network Scoring Explained
> 
> Your score is affected by OTHER people's behavior. This can penalize you for helping struggling family members.
> 
> Example: If your sibling has a low score due to medical debt, being connected to them could lower YOUR score.
> 
> You can OPT OUT of network scoring. We show this because you deserve to know."

## Key Difference
- Design A encourages action (cut ties)
- Design B encourages understanding (know the system)

---

# 📈 EXPECTED OUTCOMES

| Metric | Design A | Design B |
|--------|----------|----------|
| Daily Active Users | Very High | Moderate |
| Session Length | Long (exploration) | Short (information) |
| Score Improvement | Fast | Slower |
| User Understanding | Low (11%) | High (96%) |
| Opt-Out Rate | Very Low | Higher (23%) |
| User Anxiety | High | Low |
| Regulatory Risk | Higher | Lower |
| Ethical Standing | Questionable | Strong |

---

# 💭 REFLECTION QUESTIONS

For presentation discussion:

1. **If Design A produces better business metrics, is it justified?**

2. **Is Design B "anti-business" or just "pro-user"?**

3. **Should users have the right to choose the manipulative version if they prefer it?**

4. **Does informed consent matter if users ignore the information?**

5. **What responsibility do designers have when legal requirements are minimal?**

---

# 📁 FILE STRUCTURE
trustmetrix-prototype/
│
├── design-a-engaging/
│   ├── index.html          ← Main app interface
│   ├── style.css           ← All styling (gamified)
│   └── script.js           ← Interactions (engaging)
│
├── design-b-honest/
│   ├── index.html          ← Main app interface
│   ├── style.css           ← All styling (minimal)
│   └── script.js           ← Interactions (informative)
│
├── INSTRUCTIONS.md         ← Development context
└── APP_FLOW.md            ← This documentation

---

# 🚀 HOW TO RUN

1. Open the folder in VS Code or any editor
2. Navigate to either design folder
3. Open `index.html` in a web browser
4. Interact with the prototype

**For side-by-side comparison:**
Open both `index.html` files in separate browser tabs

---

# 👥 TEAM CREDITS

Group 5 - Social Credit Score Ethics Assignment

---

# 📅 VERSION

Prototype Version: 1.0
Last Updated: [Current Date]
Assignment: Design Ethics Case Study

---

*This documentation accompanies the TrustMetrix prototype presentation.*