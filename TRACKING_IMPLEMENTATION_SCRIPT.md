# Quick Tracking Implementation Script

## ✅ COMPLETED
- [x] home-disabled.tsx - Full tracking with voice interactions
- [x] home-illiterate.tsx - Full tracking with TTS buttons
- [x] home.tsx (elderly mode) - Full tracking
- [x] restaurant.tsx (elderly mode) - Full tracking
- [x] account.tsx (elderly mode) - Full tracking with analytics access

## 🔄 REMAINING PAGES TO TRACK

### Priority 1: Core Shopping Flow (All 3 Modes)

#### 1. cart.tsx
**Elements to Track:**
```typescript
// Import
import { useTracking } from './TrackingContext';
import TrackableButton from '../components/TrackableButton';
import { useUserMode } from './UserModeContext';

// Initialize
const { trackClick, trackNavigation } = useTracking();
const { userMode } = useUserMode();

// Track cart items
<TrackableButton
  elementId={`cart_item_${item.id}`}
  elementLabel={item.name}
  metadata={{ user_mode: userMode, item_id: item.id, price: item.price }}
  onPress={() => {}}
>
  {/* Item content */}
</TrackableButton>

// Track quantity changes
trackClick('cart_quantity_increase', item.name, { 
  user_mode: userMode, 
  item_id: item.id, 
  new_quantity: quantity + 1 
});

// Track remove item
trackClick('cart_remove_item', item.name, { 
  user_mode: userMode, 
  item_id: item.id 
});

// Track checkout button
<TrackableButton
  elementId="checkout_button"
  elementLabel="Proceed to Checkout"
  metadata={{ user_mode: userMode, cart_total: total, items_count: items.length }}
  onPress={() => {
    trackNavigation('checkout', { user_mode: userMode, cart_total: total });
    router.push('/checkout');
  }}
>
  <Text>Checkout</Text>
</TrackableButton>
```

#### 2. checkout.tsx
**Elements to Track:**
```typescript
// Track address selection
<TrackableButton
  elementId={`address_${address.id}`}
  elementLabel={address.label}
  metadata={{ user_mode: userMode, address_id: address.id }}
  onPress={() => selectAddress(address)}
>
  {/* Address card */}
</TrackableButton>

// Track payment method
trackClick('payment_method_selected', method, { 
  user_mode: userMode, 
  payment_method: method 
});

// Track place order
<TrackableButton
  elementId="place_order"
  elementLabel="Place Order"
  metadata={{ 
    user_mode: userMode, 
    total: orderTotal, 
    payment_method: selectedPayment,
    address_id: selectedAddress.id
  }}
  onPress={handlePlaceOrder}
>
  <Text>Place Order</Text>
</TrackableButton>
```

#### 3. address.tsx
**Elements to Track:**
```typescript
// Track address selection
<TrackableButton
  elementId={`select_address_${address.id}`}
  elementLabel={address.label}
  metadata={{ user_mode: userMode, address_id: address.id, address_type: address.type }}
  onPress={() => selectAddress(address)}
>
  {/* Address card */}
</TrackableButton>

// Track add new address
<TrackableButton
  elementId="add_new_address"
  elementLabel="Add New Address"
  metadata={{ user_mode: userMode }}
  onPress={() => {
    trackNavigation('add-address', { user_mode: userMode });
    router.push('/add-address');
  }}
>
  <Text>Add New Address</Text>
</TrackableButton>

// Track edit address
trackClick('edit_address', address.label, { 
  user_mode: userMode, 
  address_id: address.id 
});

// Track delete address
trackClick('delete_address', address.label, { 
  user_mode: userMode, 
  address_id: address.id 
});
```

#### 4. add-address.tsx
**Elements to Track:**
```typescript
// Track form field interactions
trackClick('address_field_focus', fieldName, { 
  user_mode: userMode, 
  field: fieldName 
});

// Track address type selection
<TrackableButton
  elementId={`address_type_${type}`}
  elementLabel={type}
  metadata={{ user_mode: userMode, address_type: type }}
  onPress={() => setAddressType(type)}
>
  <Text>{type}</Text>
</TrackableButton>

// Track save address
<TrackableButton
  elementId="save_address"
  elementLabel="Save Address"
  metadata={{ 
    user_mode: userMode, 
    address_type: addressType,
    has_label: !!label
  }}
  onPress={handleSaveAddress}
>
  <Text>Save Address</Text>
</TrackableButton>
```

#### 5. order-confirmation.tsx
**Elements to Track:**
```typescript
// Track page view
useEffect(() => {
  trackNavigation('order-confirmation', { 
    user_mode: userMode, 
    order_id: orderId 
  });
}, []);

// Track view order details
<TrackableButton
  elementId="view_order_details"
  elementLabel="View Order Details"
  metadata={{ user_mode: userMode, order_id: orderId }}
  onPress={() => {}}
>
  <Text>View Details</Text>
</TrackableButton>

// Track continue shopping
<TrackableButton
  elementId="continue_shopping"
  elementLabel="Continue Shopping"
  metadata={{ user_mode: userMode }}
  onPress={() => {
    trackNavigation('home', { user_mode: userMode, from: 'order-confirmation' });
    router.push('/home');
  }}
>
  <Text>Continue Shopping</Text>
</TrackableButton>
```

### Priority 2: Restaurant Page (Mode-Aware)

#### restaurant.tsx (Add mode detection)
```typescript
// Add at top
import { useUserMode } from './UserModeContext';
const { userMode } = useUserMode();

// Update all tracking calls to include user_mode
trackClick('category_tab', category, { 
  user_mode: userMode,  // ADD THIS
  restaurant_id: restaurantId,
  category 
});

// For disabled mode - add voice features
{userMode === 'disabled' && (
  <TrackableButton
    elementId="voice_menu_read"
    elementLabel="Read Menu Aloud"
    metadata={{ user_mode: 'disabled', restaurant_id: restaurantId }}
    onPress={() => readMenuAloud()}
  >
    <Ionicons name="mic" size={24} color="#a26dcb" />
  </TrackableButton>
)}

// For illiterate mode - add TTS for items
{userMode === 'illiterate' && (
  <TrackableButton
    elementId={`tts_item_${item.id}`}
    elementLabel={`Speak ${item.name}`}
    metadata={{ user_mode: 'illiterate', item_id: item.id }}
    onPress={() => speakText(`${item.name}, price ${item.price} rupees`)}
  >
    <Ionicons name="mic" size={16} color="#a26dcb" />
  </TrackableButton>
)}
```

### Priority 3: Account Page (Mode-Aware)

#### account.tsx (Add mode detection)
```typescript
// Add at top
import { useUserMode } from './UserModeContext';
const { userMode } = useUserMode();

// Update all tracking to include user_mode
<TrackableButton
  elementId="profile_edit"
  elementLabel="Edit Profile"
  metadata={{ user_mode: userMode }}  // ADD THIS
  onPress={() => {}}
>
  <Text>Edit Profile</Text>
</TrackableButton>

// For illiterate mode - add TTS for menu items
{userMode === 'illiterate' && (
  <TrackableButton
    elementId={`tts_menu_${item.id}`}
    elementLabel={`Speak ${item.label}`}
    metadata={{ user_mode: 'illiterate', menu_item: item.label }}
    onPress={() => speakText(item.label)}
  >
    <Ionicons name="mic" size={16} color="#a26dcb" />
  </TrackableButton>
)}
```

### Priority 4: Voice-Specific Pages (Disabled & Illiterate)

#### voice-search.tsx
```typescript
// Track voice search activation
trackClick('voice_search_start', 'Voice Search Started', { 
  user_mode: userMode 
});

// Track search query
trackClick('voice_search_query', query, { 
  user_mode: userMode, 
  query: query,
  results_count: results.length 
});

// Track result selection
trackClick('voice_search_result_selected', result.name, { 
  user_mode: userMode, 
  result_id: result.id,
  result_type: result.type 
});
```

#### voice-order-confirm.tsx
```typescript
// Track confirmation view
useEffect(() => {
  trackNavigation('voice-order-confirm', { 
    user_mode: userMode,
    order_total: total 
  });
}, []);

// Track confirm button
<TrackableButton
  elementId="voice_confirm_order"
  elementLabel="Confirm Voice Order"
  metadata={{ 
    user_mode: userMode,
    order_total: total,
    items_count: items.length
  }}
  onPress={handleConfirm}
>
  <Text>Confirm Order</Text>
</TrackableButton>

// Track cancel
trackClick('voice_order_cancel', 'Voice Order Cancelled', { 
  user_mode: userMode 
});
```

## 📊 Analytics Enhancement

### Update analytics.tsx to support mode filtering
```typescript
// Add mode filter state
const [modeFilter, setModeFilter] = useState<'all' | 'elderly' | 'disabled' | 'illiterate'>('all');

// Update query to filter by mode
const query = supabase
  .from('user_interactions')
  .select('*')
  .eq('user_id', user.id);

if (modeFilter !== 'all') {
  query.eq('user_mode', modeFilter);
}

// Add mode filter buttons
<View style={styles.modeFilters}>
  <TrackableButton
    elementId="filter_all"
    elementLabel="All Modes"
    metadata={{ filter: 'all' }}
    style={[styles.filterBtn, modeFilter === 'all' && styles.filterBtnActive]}
    onPress={() => setModeFilter('all')}
  >
    <Text>All</Text>
  </TrackableButton>
  <TrackableButton
    elementId="filter_elderly"
    elementLabel="Elderly Mode"
    metadata={{ filter: 'elderly' }}
    style={[styles.filterBtn, modeFilter === 'elderly' && styles.filterBtnActive]}
    onPress={() => setModeFilter('elderly')}
  >
    <Text>Elderly</Text>
  </TrackableButton>
  <TrackableButton
    elementId="filter_disabled"
    elementLabel="Disabled Mode"
    metadata={{ filter: 'disabled' }}
    style={[styles.filterBtn, modeFilter === 'disabled' && styles.filterBtnActive]}
    onPress={() => setModeFilter('disabled')}
  >
    <Text>Disabled</Text>
  </TrackableButton>
  <TrackableButton
    elementId="filter_illiterate"
    elementLabel="Illiterate Mode"
    metadata={{ filter: 'illiterate' }}
    style={[styles.filterBtn, modeFilter === 'illiterate' && styles.filterBtnActive]}
    onPress={() => setModeFilter('illiterate')}
  >
    <Text>Illiterate</Text>
  </TrackableButton>
</View>

// Add mode comparison chart
<View style={styles.modeComparisonSection}>
  <Text style={styles.sectionTitle}>Mode Usage Comparison</Text>
  {/* Bar chart comparing clicks across modes */}
  <View style={styles.comparisonChart}>
    <View style={styles.chartBar}>
      <Text>Elderly: {elderlyClicks}</Text>
      <View style={[styles.bar, { width: `${elderlyPercentage}%`, backgroundColor: '#a26dcb' }]} />
    </View>
    <View style={styles.chartBar}>
      <Text>Disabled: {disabledClicks}</Text>
      <View style={[styles.bar, { width: `${disabledPercentage}%`, backgroundColor: '#3498db' }]} />
    </View>
    <View style={styles.chartBar}>
      <Text>Illiterate: {illiterateClicks}</Text>
      <View style={[styles.bar, { width: `${illiteratePercentage}%`, backgroundColor: '#27ae60' }]} />
    </View>
  </View>
</View>
```

## 🎯 Implementation Checklist

### Disabled Mode
- [x] home-disabled.tsx - Voice order tracking
- [ ] restaurant.tsx - Voice menu reading
- [ ] cart.tsx - Voice cart management
- [ ] checkout.tsx - Voice checkout flow
- [ ] voice-search.tsx - Voice search tracking
- [ ] voice-order-confirm.tsx - Voice confirmation tracking

### Illiterate Mode
- [x] home-illiterate.tsx - TTS button tracking
- [ ] restaurant.tsx - TTS menu items
- [ ] cart.tsx - TTS cart items
- [ ] checkout.tsx - TTS checkout steps
- [ ] account.tsx - TTS menu items

### All Modes (Mode-Aware)
- [ ] cart.tsx
- [ ] checkout.tsx
- [ ] address.tsx
- [ ] add-address.tsx
- [ ] order-confirmation.tsx

### Analytics
- [ ] Add mode filter dropdown
- [ ] Add mode comparison charts
- [ ] Add mode-specific insights
- [ ] Add voice interaction success rates
- [ ] Add TTS usage patterns

## 🚀 Quick Copy-Paste Snippets

### Standard Button Tracking
```typescript
<TrackableButton
  elementId="button_id"
  elementLabel="Button Label"
  metadata={{ user_mode: userMode, custom_field: value }}
  style={styles.button}
  onPress={handlePress}
>
  <Text>Button Text</Text>
</TrackableButton>
```

### Navigation Tracking
```typescript
trackNavigation('screen_name', { 
  user_mode: userMode, 
  from: currentScreen,
  custom_data: value 
});
```

### Action Tracking
```typescript
trackClick('action_id', 'Action Label', { 
  user_mode: userMode,
  item_id: id,
  custom_field: value 
});
```

### Voice Interaction Tracking
```typescript
trackClick('voice_action', 'Voice Action Label', { 
  user_mode: 'disabled',
  step: stepNumber,
  success: true/false,
  input: userInput 
});
```

### TTS Tracking
```typescript
trackClick('tts_speak', text, { 
  user_mode: 'illiterate',
  tts_text: text,
  element_type: 'restaurant/item/menu' 
});
```

## 📈 Expected Analytics Insights

After full implementation, you'll be able to analyze:

1. **Mode Usage Patterns**
   - Which mode is used most?
   - Time spent in each mode
   - Conversion rates by mode

2. **Voice Interaction Success**
   - Voice order completion rate
   - Most common voice commands
   - Voice search effectiveness

3. **TTS Usage Patterns**
   - Which content gets spoken most?
   - TTS vs direct interaction ratio
   - User engagement with audio features

4. **Cross-Mode Comparison**
   - Navigation patterns across modes
   - Feature usage differences
   - Accessibility feature effectiveness

5. **Heatmaps by Mode**
   - Click patterns in elderly mode
   - Voice button usage in disabled mode
   - TTS button usage in illiterate mode
