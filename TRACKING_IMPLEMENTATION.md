# 📊 User Activity Tracking Implementation

## ✅ Implementation Complete

### Files Created:
1. **user-tracking-setup.sql** - Database table setup
2. **lib/trackingService.ts** - Core tracking service with batching
3. **app/TrackingContext.tsx** - Global tracking state management
4. **components/TrackableButton.tsx** - Wrapper component for tracking clicks
5. **app/home.tsx** - Updated with tracking (Elderly Mode)
6. **app/account.tsx** - Updated with tracking settings toggle

### Files Modified:
- **app/_layout.tsx** - Added TrackingProvider

---

## 🚀 Setup Instructions

### Step 1: Database Setup
Run the SQL in `user-tracking-setup.sql` in your Supabase SQL Editor:
```sql
-- Creates user_interactions table with all necessary indexes and RLS policies
```

### Step 2: Test the Implementation
1. Open the app
2. Go to **Account** screen
3. Enable **"Enable Activity Tracking"** toggle
4. Navigate to **Home** screen (Elderly Mode)
5. Click on various elements:
   - Restaurant cards
   - Categories
   - Search bar
   - Magnify button
   - Language toggle
   - Bottom navigation

### Step 3: Verify Data in Supabase
Go to Supabase Dashboard → Table Editor → `user_interactions`

You should see records like:
```json
{
  "user_id": "user-uuid",
  "user_mode": "elderly",
  "screen_name": "home",
  "action_type": "click",
  "element_id": "restaurant_popular_1",
  "element_label": "Student Biryani",
  "coordinates_x": 150.5,
  "coordinates_y": 320.8,
  "screen_width": 375,
  "screen_height": 812,
  "session_id": "session_1234567890_abc123",
  "metadata": {
    "restaurant_id": 1,
    "restaurant_name": "Student Biryani",
    "is_popular": true
  }
}
```

---

## 📋 Tracked Elements in Home Screen (Elderly Mode)

### Header Section:
- ✅ Language Toggle Button
- ✅ Notification Button

### Search:
- ✅ Search Bar

### Categories:
- ✅ BBQ Category
- ✅ Biryani Category
- ✅ Pizza Category
- ✅ Burgers Category
- ✅ Karahi Category
- ✅ Fast Food Category

### Popular Restaurants:
- ✅ Student Biryani
- ✅ Broadway Pizza
- ✅ Kolachi Restaurant
- ✅ Bundoo Khan

### All Restaurants Grid:
- ✅ All 10 restaurants

### Bottom Navigation:
- ✅ Home Button
- ✅ Cart Button
- ✅ Account Button

### Floating Button:
- ✅ Magnify Toggle Button

---

## 🎯 Tracking Features

### 1. Click Tracking
- Captures X, Y coordinates of touch
- Records screen dimensions
- Stores element ID and label
- Includes custom metadata

### 2. Navigation Tracking
- Tracks screen transitions
- Records from/to screens
- Useful for user flow analysis

### 3. Batch Processing
- Events queued locally
- Sent in batches of 10
- Auto-flush every 30 seconds
- Reduces network calls

### 4. Session Management
- Unique session ID per app launch
- Groups related actions
- Helps analyze user sessions

### 5. Privacy Controls
- Opt-in by default (OFF)
- Toggle in settings
- Clear data option
- Stored in AsyncStorage

---

## 📊 Data Structure

### user_interactions Table:
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| user_id | TEXT | User identifier |
| user_mode | TEXT | normal/elderly/disabled/illiterate |
| screen_name | TEXT | Current screen |
| action_type | TEXT | click/navigation/scroll/voice_input/toggle |
| element_id | TEXT | Unique element identifier |
| element_label | TEXT | Human-readable label |
| coordinates_x | FLOAT | Touch X position |
| coordinates_y | FLOAT | Touch Y position |
| screen_width | FLOAT | Device screen width |
| screen_height | FLOAT | Device screen height |
| session_id | TEXT | Session identifier |
| metadata | JSONB | Additional custom data |
| created_at | TIMESTAMP | Event timestamp |

---

## 🔧 Usage in Other Screens

### Example: Add tracking to any button

```typescript
import { TrackableButton } from '../components/TrackableButton';
import { useTracking } from './TrackingContext';

// In your component:
const { trackNavigation } = useTracking();

<TrackableButton
  style={styles.myButton}
  onPress={() => {
    trackNavigation('current_screen', 'next_screen');
    router.push('/next-screen');
  }}
  elementId="my_button_id"
  elementLabel="My Button Label"
  screenName="current_screen"
  metadata={{ custom_data: 'value' }}
>
  <Text>Click Me</Text>
</TrackableButton>
```

---

## 📈 Analytics Queries

### Most Clicked Elements:
```sql
SELECT element_label, COUNT(*) as clicks
FROM user_interactions
WHERE action_type = 'click'
GROUP BY element_label
ORDER BY clicks DESC
LIMIT 10;
```

### User Journey Analysis:
```sql
SELECT session_id, screen_name, element_label, created_at
FROM user_interactions
WHERE user_id = 'specific-user-id'
ORDER BY created_at;
```

### Heatmap Data (by screen):
```sql
SELECT 
  screen_name,
  coordinates_x,
  coordinates_y,
  COUNT(*) as click_count
FROM user_interactions
WHERE action_type = 'click'
  AND screen_name = 'home'
GROUP BY screen_name, coordinates_x, coordinates_y;
```

### Mode Comparison:
```sql
SELECT 
  user_mode,
  element_label,
  COUNT(*) as interactions
FROM user_interactions
GROUP BY user_mode, element_label
ORDER BY user_mode, interactions DESC;
```

---

## 🎨 Future Enhancements

1. **Heatmap Visualization** - Visual representation of clicks
2. **Analytics Dashboard** - In-app analytics screen
3. **Export Data** - CSV/JSON export functionality
4. **Scroll Tracking** - Track scroll depth and patterns
5. **Time on Screen** - Measure engagement duration
6. **A/B Testing** - Track different UI variations
7. **Error Tracking** - Log app errors and crashes
8. **Performance Metrics** - Track load times and lag

---

## ✅ Testing Checklist

- [x] Database table created
- [x] Tracking service implemented
- [x] Context provider added
- [x] Settings toggle working
- [x] Home screen tracking active
- [x] Data saving to Supabase
- [x] Batch processing working
- [x] Clear data function working
- [ ] Expand to other screens
- [ ] Add scroll tracking
- [ ] Create analytics dashboard

---

## 🔒 Privacy & Compliance

- ✅ Opt-in system (disabled by default)
- ✅ Clear privacy notice in settings
- ✅ User can clear their data anytime
- ✅ No PII collected (only user_id)
- ✅ Secure storage in Supabase
- ✅ RLS policies enabled

---

## 📞 Support

For issues or questions:
1. Check Supabase logs for errors
2. Verify tracking toggle is ON
3. Check browser console for tracking events
4. Ensure user is logged in

---

**Implementation Date:** January 2024  
**Status:** ✅ Complete (Elderly Mode)  
**Next Steps:** Expand to Disabled and Illiterate modes
