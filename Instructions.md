# TrustMetrix Prototype - Complete Development Instructions

## PROJECT OVERVIEW

This is a college assignment creating two contrasting mobile app prototypes for TrustMetrix, a fictional social credit scoring system used in Southeast Asia. The app shows users their "Reputation Score" which affects their access to loans, housing, and jobs.

We are the Chief Design Officer tasked with designing the consumer-facing app. We created TWO versions to compare ethical approaches to design.

---

## THE TWO DESIGNS

### DESIGN A: "TrustMetrix Pro" (Maximally Engaging)
**Location:** `/design-a-engaging/`
**Philosophy:** Maximize engagement through gamification
**Goal:** Get users addicted, drive behavior change, improve business metrics
**Ethical Concern:** Manipulates users without true informed consent

**Visual Style:**
- Bright, exciting colors (Primary: #4CAF50 green, Accent: #FF9800 orange, Secondary: #2196F3 blue)
- Rounded corners everywhere (12-16px border-radius)
- Shadows and depth (box-shadow on cards)
- Gradient backgrounds on buttons and hero sections
- Animations and transitions (smooth, celebratory)
- Emojis used liberally
- Game-like feel (badges, progress bars, leaderboards)
- Dopamine-inducing design patterns

**Key Features:**
1. Animated circular score display with progress ring
2. Celebration messages and emojis
3. Daily streak counter with fire emoji
4. Colorful progress bars for each category
5. Achievement badges (earned and locked)
6. Daily challenges with point rewards
7. "Smart Tips" suggesting behavior changes
8. Friend leaderboard with rankings
9. Push notification style alerts
10. Bottom navigation with icons

### DESIGN B: "TrustMetrix Clear" (Maximally Honest)
**Location:** `/design-b-honest/`
**Philosophy:** Maximize transparency and informed consent
**Goal:** Help users truly understand the system, even if they choose to leave
**Ethical Stance:** Respects human dignity over business metrics

**Visual Style:**
- Minimal, serious colors (White background, black text, gray accents)
- Red/orange only for warnings
- No rounded corners (or minimal, 4px max)
- No shadows or gradients
- No animations
- No emojis (except warning ⚠️ symbol)
- Clean typography, high readability
- Feels like a government document or medical form
- Information-dense but organized

**Key Features:**
1. Plain numerical score display (no celebration)
2. Clear context about what the score means
3. Warning boxes about data usage
4. Simple table showing score breakdown
5. Full list of data being collected
6. Opt-out buttons for each data category
7. Serious warning boxes about network and location scoring
8. User rights section (download data, delete data, opt out)
9. Educational links
10. Simple text-based navigation

---

## SAMPLE DATA (Use in Both Designs)

### User Profile
- Name: Sarah Chen
- Current Score: 724 (out of 900)
- Score Tier: "Good Standing"
- Ranking: Top 35% of users

### Score Breakdown
| Category | Score | Maximum | Percentage |
|----------|-------|---------|------------|
| Payment History | 178 | 200 | 89% |
| Social Behavior | 156 | 200 | 78% |
| Employment | 134 | 150 | 89% |
| Network Quality | 142 | 200 | 71% |
| Location | 114 | 150 | 76% |

### Friends Leaderboard (Design A only)
1. Michael Tan - 812 points (Gold)
2. Sarah Chen (You) - 724 points (Silver)
3. Priya Sharma - 698 points (Bronze)
4. James Wong - 651 points
5. Maria Santos - 589 points

### Badges (Design A only)
| Badge Name | Status | Icon | Description |
|------------|--------|------|-------------|
| Reliable Payer | Earned | 💳 | Paid bills on time for 6 months |
| Social Butterfly | Earned | 🦋 | Active positive social media presence |
| Career Climber | Earned | 📈 | Stable employment 2+ years |
| Network Builder | Locked | 🔒 | Need higher-scoring connections |
| Premium Lifestyle | Locked | 🔒 | Shop at premium retailers |

### Daily Challenge (Design A only)
- Challenge: "Post about your workplace on social media"
- Reward: +5 points
- Button: "Complete Challenge"

### Smart Tips (Design A only)
1. "3 connections are lowering your score" → "Review Network" button
2. "Shop at Plaza Premium for +10 points" → "Learn More" button

### Warning Messages (Design B only)
1. Network Warning: "Your score is affected by the scores of people you are connected to. This includes friends and family members who may not know they impact your rating."
2. Location Warning: "Neighborhood classifications may correlate with demographic factors. Your individual behavior may not be reflected in this category."

### Data Collection List (Design B only)
1. ✓ Payment records from financial institutions
2. ✓ Public social media posts and activity
3. ✓ Employment verification data
4. ✓ Your social connections and their scores [OPT OUT available]
5. ✓ Your residential address classification [OPT OUT available]

### User Rights (Design B only)
1. Download all my data
2. Request data deletion
3. Opt out of scoring entirely
Note: "Opting out may affect your access to services that use TrustMetrix"

---

## TECHNICAL SPECIFICATIONS

### Mobile Frame
- Width: 375px (iPhone size)
- Height: 812px
- Border-radius: 40px
- Border: 8px solid dark color
- Centered on page
- Scrollable content inside

### File Structure
trustmetrix-prototype/
├── design-a-engaging/
│   ├── index.html      (Main HTML structure)
│   ├── style.css       (All styling)
│   └── script.js       (Interactivity)
├── design-b-honest/
│   ├── index.html      (Main HTML structure)
│   ├── style.css       (All styling)
│   └── script.js       (Interactivity)
├── INSTRUCTIONS.md     (This file)
└── APP_FLOW.md         (Documentation of both apps)

### CSS Requirements
- Mobile-first responsive design
- Smooth transitions where appropriate (Design A only)
- Proper visual hierarchy
- Consistent spacing (use 8px grid system)
- Accessible color contrast

### JavaScript Requirements
- Button click handlers
- Toggle switches for opt-out (Design B)
- Tab/navigation switching
- Simple animations (Design A only)
- No external libraries needed

---

## INTERACTION SPECIFICATIONS

### Design A Interactions
1. Score circle should have subtle pulse animation
2. Progress bars should animate on page load (fill from 0 to value)
3. Badges should be horizontally scrollable
4. Challenge button should have hover effect (brighten)
5. Tip buttons should have click feedback
6. Leaderboard current user row should be highlighted
7. Bottom navigation should show active state
8. Notification bell should be clickable (show alert)

### Design B Interactions
1. Opt-out buttons should toggle state (show "OPTED OUT" when clicked)
2. Rights buttons should show confirmation when clicked
3. Info icon should show tooltip or alert
4. Navigation should show active state
5. Learn more link should be clickable
6. All interactions should be simple and functional (no flashy effects)

---

## COLOR PALETTES

### Design A Colors
```css
--primary-green: #4CAF50;
--primary-green-dark: #45a049;
--accent-orange: #FF9800;
--accent-orange-dark: #F57C00;
--secondary-blue: #2196F3;
--secondary-blue-dark: #1976D2;
--background: #f8f9fa;
--card-background: #ffffff;
--text-primary: #2d3436;
--text-secondary: #666666;
--gold: #FFD700;
--silver: #C0C0C0;
--bronze: #CD7F32;
--danger: #e74c3c;

### Design B Colors
--background: #ffffff;
--background-secondary: #f5f5f5;
--text-primary: #333333;
--text-secondary: #666666;
--text-muted: #888888;
--border: #e0e0e0;
--border-light: #f0f0f0;
--warning-bg: #FFF8E1;
--warning-border: #FF9800;
--warning-text: #E65100;
--danger-bg: #FFEBEE;
--danger-border: #D32F2F;
--danger-text: #C62828;
--success: #4CAF50;

