# 📊 Analytics Dashboard Guide

## 🎯 How to View Your Tracking Data

### Step 1: Enable Tracking
1. Open the app
2. Go to **Account** screen (bottom navigation)
3. Scroll to **"Privacy & Tracking"** section
4. Toggle **"Enable Activity Tracking"** to ON

### Step 2: Access Analytics
1. Once tracking is enabled, you'll see a new button:
   **"View Activity Analytics"** 📊
2. Tap this button to open the analytics dashboard

---

## 📈 Analytics Dashboard Features

### 4 Tabs Available:

#### 1️⃣ **Overview Tab**
Shows a summary of your activity:
- **Total Clicks** - How many times you've clicked elements
- **Sessions** - Number of app sessions
- **Top 5 Clicked Elements** - Most frequently clicked items
- **Screen Visits** - Which screens you visit most

#### 2️⃣ **Top Clicks Tab**
Detailed list of all clicked elements:
- Ranked from most to least clicked
- Visual progress bars
- Gold badge for top 3 items
- Shows exact click counts

#### 3️⃣ **Screens Tab**
Screen interaction breakdown:
- All screens you've visited
- Number of interactions per screen
- Sorted by most visited

#### 4️⃣ **Recent Tab**
Your latest activity:
- Last 20 interactions
- Shows element name and screen
- Time stamps (e.g., "5m ago", "2h ago")
- Click vs Navigation indicators

---

## 🔄 Refresh Data

Tap the **refresh icon** (↻) in the top-right corner to reload the latest data from the database.

---

## 📊 What Data is Tracked?

### Tracked Elements in Home Screen:
✅ Language toggle button  
✅ Notification button  
✅ Search bar  
✅ Category cards (BBQ, Biryani, Pizza, etc.)  
✅ Restaurant cards (Popular & Grid)  
✅ Magnify button  
✅ Bottom navigation (Home, Cart, Account)  

### Data Points Captured:
- Element name (e.g., "Student Biryani")
- Screen name (e.g., "home")
- Action type (click, navigation)
- Timestamp
- Touch coordinates (X, Y)
- Session ID
- User mode (elderly/disabled/illiterate)

---

## 🎨 Visual Features

### Color Coding:
- **Purple (#a26dcb)** - Primary actions and values
- **Gold (#ffd700)** - Top ranked items
- **Green (#27ae60)** - Sessions count
- **Gray (#95a5a6)** - Timestamps

### Icons:
- 👆 Finger print - Click actions
- 🧭 Navigate - Navigation actions
- 📱 Phone - Screen indicators
- ⏱️ Time - Sessions

---

## 📱 Example Analytics View

```
┌─────────────────────────────────┐
│  Activity Analytics        ↻    │
├─────────────────────────────────┤
│ Overview | Top Clicks | Screens │
├─────────────────────────────────┤
│                                 │
│  👆 Total Clicks    ⏱️ Sessions │
│      127               8        │
│                                 │
│  Top 5 Clicked Elements         │
│  🥇 Student Biryani      23     │
│  🥈 Search               18     │
│  🥉 Cart                 15     │
│  4️⃣ Magnify Button       12     │
│  5️⃣ Broadway Pizza       10     │
│                                 │
│  Screen Visits                  │
│  📱 home                 45     │
│  📱 restaurant           28     │
│  📱 cart                 15     │
└─────────────────────────────────┘
```

---

## 🔒 Privacy & Data Management

### Clear Your Data:
1. Go to **Account** → **Privacy & Tracking**
2. Tap **"Clear Tracking Data"** button
3. Confirm deletion
4. All your tracking data will be permanently deleted

### Disable Tracking:
1. Toggle **"Enable Activity Tracking"** to OFF
2. No new data will be collected
3. Existing data remains until you clear it

---

## 💡 Use Cases

### For Users:
- See which features you use most
- Understand your app usage patterns
- Track your activity over time

### For Developers:
- Identify popular features
- Find unused features
- Optimize user experience
- A/B testing insights
- Heatmap data for UI improvements

---

## 🚀 Advanced Analytics (Future)

Coming soon:
- 📊 Visual heatmaps
- 📈 Usage graphs over time
- 🎯 Goal tracking
- 📤 Export data (CSV/JSON)
- 🔍 Filter by date range
- 📊 Compare modes (elderly vs disabled)

---

## 🆘 Troubleshooting

### No data showing?
1. Make sure tracking is enabled
2. Use the app for a few minutes
3. Tap refresh button
4. Check if you're logged in

### Analytics not loading?
1. Check internet connection
2. Verify Supabase is running
3. Check console for errors
4. Try logging out and back in

### Want to reset everything?
1. Clear tracking data
2. Disable tracking
3. Re-enable tracking
4. Start fresh!

---

## 📞 Quick Access

**Path to Analytics:**  
Account → Privacy & Tracking → View Activity Analytics

**Keyboard Shortcut:**  
None (mobile app)

**Direct Route:**  
`/analytics`

---

**Last Updated:** January 2024  
**Version:** 1.0  
**Status:** ✅ Active
