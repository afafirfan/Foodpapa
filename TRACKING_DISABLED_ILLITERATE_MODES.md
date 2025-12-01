# User Tracking for Disabled & Illiterate Modes

## Overview
This guide implements comprehensive user activity tracking for **disabled mode** and **illiterate mode** across all pages. The tracking system captures clicks, navigation, voice interactions, and text-to-speech usage.

## Pages to Track

### Disabled Mode Pages
1. ✅ home-disabled.tsx
2. restaurant.tsx (when accessed from disabled mode)
3. account.tsx (disabled mode view)
4. cart.tsx (disabled mode view)
5. checkout.tsx (disabled mode view)
6. address.tsx (disabled mode view)
7. add-address.tsx (disabled mode view)
8. order-confirmation.tsx (disabled mode view)
9. voice-order-confirm.tsx
10. voice-search.tsx

### Illiterate Mode Pages
1. ✅ home-illiterate.tsx
2. restaurant.tsx (when accessed from illiterate mode)
3. account.tsx (illiterate mode view)
4. cart.tsx (illiterate mode view)
5. checkout.tsx (illiterate mode view)
6. address.tsx (illiterate mode view)
7. add-address.tsx (illiterate mode view)
8. order-confirmation.tsx (illiterate mode view)

## Implementation Steps

### Step 1: Import Required Dependencies
Add to the top of each file:
```typescript
import { useTracking } from './TrackingContext';
import TrackableButton from '../components/TrackableButton';
```

### Step 2: Initialize Tracking Hook
Inside the component:
```typescript
const { trackClick, trackNavigation } = useTracking();
```

### Step 3: Track Elements

#### For Disabled Mode - Track Voice Interactions
```typescript
// Track voice modal open
<TrackableButton
  elementId="voice_order_button"
  elementLabel="Start Voice Order"
  metadata={{ user_mode: 'disabled' }}
  onPress={startVoiceOrder}
>
  <Ionicons name="mic" size={56} color="#fff" />
</TrackableButton>

// Track voice input steps
trackClick('voice_step_1', 'Select Restaurant', {
  user_mode: 'disabled',
  step: 1,
  restaurant: selectedRestaurant?.name
});

// Track voice order completion
trackClick('voice_order_complete', 'Order Placed via Voice', {
  user_mode: 'disabled',
  restaurant: selectedRestaurant.name,
  item: selectedItem.name,
  total: selectedItem.price,
  payment_method: payment
});
```

#### For Illiterate Mode - Track Text-to-Speech
```typescript
// Track TTS button clicks
<TrackableButton
  elementId="tts_categories"
  elementLabel="Speak Categories"
  metadata={{ user_mode: 'illiterate', tts_text: 'Categories' }}
  onPress={() => speakText('Categories')}
>
  <Ionicons name="mic" size={18} color="#a26dcb" />
</TrackableButton>

// Track restaurant TTS
<TrackableButton
  elementId={`tts_restaurant_${restaurant.id}`}
  elementLabel={`Speak ${restaurant.name}`}
  metadata={{ 
    user_mode: 'illiterate',
    restaurant_id: restaurant.id,
    restaurant_name: restaurant.name
  }}
  onPress={() => speakText(restaurant.name)}
>
  <Ionicons name="mic" size={16} color="#a26dcb" />
</TrackableButton>
```

### Step 4: Track Navigation
```typescript
// Track page navigation
const handleRestaurantPress = (restaurant: any) => {
  trackNavigation('restaurant', {
    user_mode: 'disabled', // or 'illiterate'
    restaurant_id: restaurant.id,
    restaurant_name: restaurant.name
  });
  router.push(`/restaurant?id=${restaurant.id}`);
};

// Track bottom nav
<TrackableButton
  elementId="nav_account"
  elementLabel="Account Navigation"
  metadata={{ user_mode: 'disabled' }}
  onPress={() => {
    trackNavigation('account', { user_mode: 'disabled' });
    router.push('/account');
  }}
>
  <Ionicons name="person" size={36} color="#fff" />
  <Text style={styles.navLabel}>{t('account')}</Text>
</TrackableButton>
```

## Quick Implementation Template

### For home-disabled.tsx
```typescript
// 1. Import
import { useTracking } from './TrackingContext';
import TrackableButton from '../components/TrackableButton';

// 2. Initialize
const { trackClick, trackNavigation } = useTracking();

// 3. Track voice button
<TrackableButton
  elementId="voice_order_start"
  elementLabel="Start Voice Order"
  metadata={{ user_mode: 'disabled' }}
  style={styles.cartButton}
  onPress={startVoiceOrder}
>
  <Ionicons name="mic" size={56} color="#fff" />
</TrackableButton>

// 4. Track voice steps in handleInput
if (step === 1 && restaurant) {
  trackClick('voice_restaurant_selected', restaurant.name, {
    user_mode: 'disabled',
    restaurant_id: restaurant.id
  });
}

// 5. Track navigation
<TrackableButton
  elementId="nav_home"
  elementLabel="Home"
  metadata={{ user_mode: 'disabled' }}
  style={styles.navItem}
  onPress={() => trackNavigation('home', { user_mode: 'disabled' })}
>
  <Ionicons name="home" size={36} color="#fff" />
  <Text style={styles.navLabel}>{t('home')}</Text>
</TrackableButton>
```

### For home-illiterate.tsx
```typescript
// 1. Import
import { useTracking } from './TrackingContext';
import TrackableButton from '../components/TrackableButton';

// 2. Initialize
const { trackClick, trackNavigation } = useTracking();

// 3. Track TTS buttons
<TrackableButton
  elementId="tts_section_categories"
  elementLabel="Speak Categories"
  metadata={{ user_mode: 'illiterate', tts_text: 'Categories' }}
  onPress={() => speakText('Categories')}
>
  <Ionicons name="mic" size={18} color="#a26dcb" />
</TrackableButton>

// 4. Track restaurant cards with TTS
{popularRestaurants.map((restaurant) => (
  <View key={restaurant.id}>
    <TrackableButton
      elementId={`restaurant_card_${restaurant.id}`}
      elementLabel={restaurant.name}
      metadata={{ 
        user_mode: 'illiterate',
        restaurant_id: restaurant.id,
        rating: restaurant.rating
      }}
      style={styles.popularCard}
      onPress={() => handleRestaurantPress(restaurant)}
    >
      {/* Card content */}
    </TrackableButton>
    
    <TrackableButton
      elementId={`tts_restaurant_${restaurant.id}`}
      elementLabel={`Speak ${restaurant.name}`}
      metadata={{ 
        user_mode: 'illiterate',
        restaurant_id: restaurant.id,
        tts_text: restaurant.name
      }}
      onPress={() => speakText(restaurant.name)}
    >
      <Ionicons name="mic" size={16} color="#a26dcb" />
    </TrackableButton>
  </View>
))}
```

## Analytics Dashboard Access

The analytics dashboard automatically filters by user mode:
- View disabled mode analytics: Filter by `user_mode: 'disabled'`
- View illiterate mode analytics: Filter by `user_mode: 'illiterate'`
- Compare modes: Use the mode filter in analytics.tsx

## Key Tracking Points

### Disabled Mode Priorities
1. ✅ Voice order button clicks
2. ✅ Voice step progression (restaurant → item → address → payment)
3. ✅ Voice input success/failure rates
4. ✅ Voice order completion
5. ✅ Navigation patterns
6. ✅ Search interactions
7. ✅ Notification views

### Illiterate Mode Priorities
1. ✅ Text-to-speech button usage
2. ✅ Which content gets spoken most
3. ✅ Restaurant card interactions
4. ✅ Category browsing patterns
5. ✅ Voice order usage (same as disabled)
6. ✅ Navigation patterns
7. ✅ TTS vs direct interaction ratio

## Database Schema
The existing `user_interactions` table supports both modes:
- `user_mode`: 'disabled' or 'illiterate'
- `metadata`: Stores mode-specific data (voice steps, TTS text, etc.)
- All other fields remain the same

## Next Steps
1. ✅ Implement tracking in home-disabled.tsx
2. ✅ Implement tracking in home-illiterate.tsx
3. Add tracking to restaurant.tsx (mode-aware)
4. Add tracking to account.tsx (mode-aware)
5. Add tracking to cart.tsx (mode-aware)
6. Add tracking to checkout.tsx (mode-aware)
7. Add tracking to address pages (mode-aware)
8. Add tracking to order-confirmation.tsx (mode-aware)
9. Enhance analytics.tsx with mode comparison charts

## Testing Checklist
- [ ] Voice order tracking in disabled mode
- [ ] TTS button tracking in illiterate mode
- [ ] Navigation tracking across both modes
- [ ] Analytics dashboard shows correct mode data
- [ ] Heatmap visualization works for both modes
- [ ] Mode comparison in analytics
