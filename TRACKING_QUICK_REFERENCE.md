# 🚀 Tracking Quick Reference Card

## 📦 Import Block (Copy-Paste)
```typescript
import { useTracking } from './TrackingContext';
import TrackableButton from '../components/TrackableButton';
import { useUserMode } from './UserModeContext';
```

## 🎣 Initialize Hooks (Copy-Paste)
```typescript
const { trackClick, trackNavigation } = useTracking();
const { userMode } = useUserMode();
```

## 🔘 Button Tracking Templates

### Standard Button
```typescript
<TrackableButton
  elementId="button_id"
  elementLabel="Button Label"
  metadata={{ user_mode: userMode }}
  style={styles.button}
  onPress={handlePress}
>
  <Text>Click Me</Text>
</TrackableButton>
```

### Button with Navigation
```typescript
<TrackableButton
  elementId="nav_cart"
  elementLabel="Go to Cart"
  metadata={{ user_mode: userMode }}
  onPress={() => {
    trackNavigation('cart', { user_mode: userMode });
    router.push('/cart');
  }}
>
  <Text>Cart</Text>
</TrackableButton>
```

### Button with Item Data
```typescript
<TrackableButton
  elementId={`add_to_cart_${item.id}`}
  elementLabel={`Add ${item.name}`}
  metadata={{ 
    user_mode: userMode,
    item_id: item.id,
    item_name: item.name,
    price: item.price
  }}
  onPress={() => addToCart(item)}
>
  <Text>Add to Cart</Text>
</TrackableButton>
```

## 🎤 Voice Tracking (Disabled Mode)

### Voice Button
```typescript
<TrackableButton
  elementId="voice_order_start"
  elementLabel="Start Voice Order"
  metadata={{ user_mode: 'disabled' }}
  onPress={startVoiceOrder}
>
  <Ionicons name="mic" size={56} color="#fff" />
</TrackableButton>
```

### Voice Step Tracking
```typescript
// Step 1: Restaurant Selection
trackClick('voice_restaurant_selected', restaurant.name, { 
  user_mode: 'disabled',
  restaurant_id: restaurant.id,
  step: 1
});

// Step 2: Item Selection
trackClick('voice_item_selected', item.name, { 
  user_mode: 'disabled',
  item_id: item.id,
  price: item.price,
  step: 2
});

// Step 3: Address Selection
trackClick('voice_address_selected', address.label, { 
  user_mode: 'disabled',
  address_id: address.id,
  step: 3
});

// Step 4: Payment Selection
trackClick('voice_payment_selected', 'Cash on Delivery', { 
  user_mode: 'disabled',
  payment_method: 'Cash on Delivery',
  step: 4
});

// Order Complete
trackClick('voice_order_complete', 'Order Placed', { 
  user_mode: 'disabled',
  restaurant: restaurant.name,
  item: item.name,
  total: total,
  payment_method: payment
});
```

## 🔊 TTS Tracking (Illiterate Mode)

### TTS Button
```typescript
<TrackableButton
  elementId="tts_categories"
  elementLabel="Speak Categories"
  metadata={{ 
    user_mode: 'illiterate',
    tts_text: 'Categories'
  }}
  onPress={() => speakText('Categories')}
>
  <Ionicons name="mic" size={18} color="#a26dcb" />
</TrackableButton>
```

### TTS with speakText Function
```typescript
const speakText = (text: string) => {
  trackClick('tts_speak', text, { 
    user_mode: 'illiterate',
    tts_text: text
  });
  Speech.speak(text, { language: 'en' });
};
```

### TTS for Restaurant
```typescript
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
```

## 🧭 Navigation Tracking

### Simple Navigation
```typescript
trackNavigation('screen_name', { user_mode: userMode });
```

### Navigation with Context
```typescript
trackNavigation('restaurant', { 
  user_mode: userMode,
  restaurant_id: restaurant.id,
  restaurant_name: restaurant.name,
  from: 'home'
});
```

### Navigation with Router
```typescript
const handleNavigate = (screen: string) => {
  trackNavigation(screen, { user_mode: userMode });
  router.push(`/${screen}`);
};
```

## 🎬 Action Tracking

### Simple Action
```typescript
trackClick('action_id', 'Action Label', { user_mode: userMode });
```

### Action with Data
```typescript
trackClick('add_to_cart', item.name, { 
  user_mode: userMode,
  item_id: item.id,
  quantity: quantity,
  price: item.price
});
```

### Action with Success/Failure
```typescript
try {
  await performAction();
  trackClick('action_success', 'Action Completed', { 
    user_mode: userMode,
    success: true
  });
} catch (error) {
  trackClick('action_failure', 'Action Failed', { 
    user_mode: userMode,
    success: false,
    error: error.message
  });
}
```

## 🛒 Shopping Flow Tracking

### Cart Operations
```typescript
// Add to cart
trackClick('cart_add_item', item.name, { 
  user_mode: userMode,
  item_id: item.id,
  price: item.price
});

// Remove from cart
trackClick('cart_remove_item', item.name, { 
  user_mode: userMode,
  item_id: item.id
});

// Update quantity
trackClick('cart_quantity_change', item.name, { 
  user_mode: userMode,
  item_id: item.id,
  old_quantity: oldQty,
  new_quantity: newQty
});

// Proceed to checkout
trackClick('cart_checkout', 'Checkout', { 
  user_mode: userMode,
  cart_total: total,
  items_count: items.length
});
```

### Checkout Operations
```typescript
// Select address
trackClick('checkout_address_selected', address.label, { 
  user_mode: userMode,
  address_id: address.id
});

// Select payment
trackClick('checkout_payment_selected', method, { 
  user_mode: userMode,
  payment_method: method
});

// Place order
trackClick('checkout_place_order', 'Order Placed', { 
  user_mode: userMode,
  total: total,
  payment_method: payment,
  address_id: address.id
});
```

## 📍 Address Tracking

### Select Address
```typescript
trackClick('address_selected', address.label, { 
  user_mode: userMode,
  address_id: address.id,
  address_type: address.type
});
```

### Add New Address
```typescript
trackClick('address_add_new', 'Add Address', { 
  user_mode: userMode,
  address_type: type,
  has_label: !!label
});
```

### Edit/Delete Address
```typescript
// Edit
trackClick('address_edit', address.label, { 
  user_mode: userMode,
  address_id: address.id
});

// Delete
trackClick('address_delete', address.label, { 
  user_mode: userMode,
  address_id: address.id
});
```

## 🔍 Search Tracking

### Search Bar Click
```typescript
<TrackableButton
  elementId="search_bar"
  elementLabel="Search"
  metadata={{ user_mode: userMode }}
  onPress={() => {
    trackNavigation('search', { user_mode: userMode });
    router.push('/search');
  }}
>
  <Ionicons name="search" size={24} />
  <Text>Search</Text>
</TrackableButton>
```

### Search Query
```typescript
trackClick('search_query', query, { 
  user_mode: userMode,
  query: query,
  results_count: results.length
});
```

### Search Result Click
```typescript
trackClick('search_result_click', result.name, { 
  user_mode: userMode,
  result_id: result.id,
  result_type: result.type,
  position: index
});
```

## 👤 Account Tracking

### Profile Actions
```typescript
// Edit profile
trackClick('profile_edit', 'Edit Profile', { user_mode: userMode });

// View orders
trackClick('orders_view', 'View Orders', { user_mode: userMode });

// Manage addresses
trackClick('addresses_manage', 'Manage Addresses', { user_mode: userMode });

// Logout
trackClick('logout', 'Logout', { user_mode: userMode });
```

## 📊 Analytics Access

### View Analytics
```typescript
<TrackableButton
  elementId="view_analytics"
  elementLabel="View Analytics"
  metadata={{ user_mode: userMode }}
  onPress={() => {
    trackNavigation('analytics', { user_mode: userMode });
    router.push('/analytics');
  }}
>
  <Text>View Activity Analytics</Text>
</TrackableButton>
```

### Clear Tracking Data
```typescript
<TrackableButton
  elementId="clear_tracking"
  elementLabel="Clear Tracking Data"
  metadata={{ user_mode: userMode }}
  onPress={handleClearTracking}
>
  <Text>Clear Tracking Data</Text>
</TrackableButton>
```

## 🎨 Mode-Specific Features

### Elderly Mode (Magnification)
```typescript
<TrackableButton
  elementId="magnify_toggle"
  elementLabel="Toggle Magnification"
  metadata={{ 
    user_mode: 'elderly',
    magnify_enabled: isMagnified
  }}
  onPress={toggleMagnify}
>
  <Ionicons name="search" size={24} />
</TrackableButton>
```

### Disabled Mode (Voice)
```typescript
// Already covered in Voice Tracking section above
```

### Illiterate Mode (TTS)
```typescript
// Already covered in TTS Tracking section above
```

## 🎯 Common Patterns

### List Item Click
```typescript
{items.map((item, index) => (
  <TrackableButton
    key={item.id}
    elementId={`item_${item.id}`}
    elementLabel={item.name}
    metadata={{ 
      user_mode: userMode,
      item_id: item.id,
      position: index
    }}
    onPress={() => handleItemClick(item)}
  >
    <Text>{item.name}</Text>
  </TrackableButton>
))}
```

### Tab Navigation
```typescript
{tabs.map((tab) => (
  <TrackableButton
    key={tab.id}
    elementId={`tab_${tab.id}`}
    elementLabel={tab.label}
    metadata={{ 
      user_mode: userMode,
      tab_id: tab.id
    }}
    onPress={() => setActiveTab(tab.id)}
  >
    <Text>{tab.label}</Text>
  </TrackableButton>
))}
```

### Modal Actions
```typescript
// Open modal
trackClick('modal_open', modalName, { 
  user_mode: userMode,
  modal_name: modalName
});

// Close modal
trackClick('modal_close', modalName, { 
  user_mode: userMode,
  modal_name: modalName
});
```

## ⚡ Performance Tips

1. **Batch Processing** - Events are automatically batched (10 events or 30 seconds)
2. **Async Operations** - Tracking doesn't block UI
3. **Minimal Metadata** - Only include necessary data
4. **Reuse Element IDs** - Use consistent naming across pages

## 🐛 Debugging

### Check if Tracking is Enabled
```typescript
const { isTrackingEnabled } = useTracking();
console.log('Tracking enabled:', isTrackingEnabled);
```

### View Session ID
```typescript
const { sessionId } = useTracking();
console.log('Session ID:', sessionId);
```

### Test Tracking Call
```typescript
trackClick('test_click', 'Test', { 
  user_mode: userMode,
  test: true
});
```

## 📝 Naming Conventions

### Element IDs
- Use snake_case: `add_to_cart`, `nav_home`
- Be descriptive: `voice_restaurant_selected` not `vrs`
- Include context: `cart_item_${id}` not just `item_${id}`

### Element Labels
- Use Title Case: "Add to Cart", "View Details"
- Be user-friendly: "Start Voice Order" not "Init Voice"
- Match UI text when possible

### Metadata Keys
- Use snake_case: `user_mode`, `item_id`, `restaurant_name`
- Be consistent: Always use `item_id` not sometimes `itemId`
- Include units: `price_rupees` not just `price`

## 🎓 Best Practices

1. ✅ Always include `user_mode` in metadata
2. ✅ Track both success and failure states
3. ✅ Use TrackableButton for all clickable elements
4. ✅ Track navigation with context
5. ✅ Include relevant IDs (item_id, restaurant_id, etc.)
6. ✅ Use descriptive element IDs and labels
7. ✅ Test tracking in all three modes
8. ✅ Check analytics dashboard regularly

## 🚫 Common Mistakes

1. ❌ Forgetting to import useUserMode
2. ❌ Not including user_mode in metadata
3. ❌ Using TouchableOpacity instead of TrackableButton
4. ❌ Inconsistent element ID naming
5. ❌ Missing navigation tracking
6. ❌ Not tracking error states
7. ❌ Hardcoding user_mode instead of using hook

## 📚 Related Documentation

- **TRACKING_IMPLEMENTATION_SCRIPT.md** - Detailed page-by-page guide
- **TRACKING_DISABLED_ILLITERATE_MODES.md** - Mode-specific implementation
- **TRACKING_STATUS_SUMMARY.md** - Current progress and status
- **ANALYTICS_ENHANCED.md** - Analytics dashboard details

---

**Quick Tip:** Keep this file open while implementing tracking for instant copy-paste access! 🚀
