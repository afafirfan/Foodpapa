# 🚀 Quick Tracking Implementation Guide

## ✅ What's Already Done

1. **Home Page** - Fully tracked ✅
2. **Restaurant Page** - Fully tracked ✅
3. **Account Page** - Fully tracked ✅
4. **Analytics Page** - Fully tracked ✅

---

## 📋 How to Add Tracking to Remaining Pages

### Step 1: Add Imports (Top of file)

```typescript
import { useTracking } from './TrackingContext';
import { TrackableButton } from '../components/TrackableButton';
```

### Step 2: Add Hook (Inside component)

```typescript
const { trackClick, trackNavigation } = useTracking();
```

### Step 3: Replace TouchableOpacity

**Before:**
```typescript
<TouchableOpacity onPress={() => router.push('/cart')}>
  <Text>Go to Cart</Text>
</TouchableOpacity>
```

**After:**
```typescript
<TrackableButton
  onPress={() => {
    trackNavigation('current_screen', 'cart');
    router.push('/cart');
  }}
  elementId="go_to_cart"
  elementLabel="Go to Cart"
  screenName="current_screen"
>
  <Text>Go to Cart</Text>
</TrackableButton>
```

---

## 📄 Page-by-Page Guide

### **CART PAGE** (`cart.tsx`)

**Elements to Track:**
1. Back button → `elementId: "back_button"`
2. Quantity buttons → `elementId: "qty_increase_{item_id}"` / `"qty_decrease_{item_id}"`
3. Remove buttons → `elementId: "remove_item_{item_id}"`
4. Apply voucher → `elementId: "apply_voucher"`
5. Checkout button → `elementId: "proceed_checkout"`
6. Magnify button → `elementId: "magnify_button"`

**Example:**
```typescript
<TrackableButton
  onPress={() => updateQuantity(item.id, item.quantity + 1)}
  elementId={`qty_increase_${item.id}`}
  elementLabel={`Increase ${item.name}`}
  screenName="cart"
  metadata={{ item_id: item.id, item_name: item.name, new_qty: item.quantity + 1 }}
>
  <Ionicons name="add" size={20} color="#7d31b5" />
</TrackableButton>
```

---

### **ADDRESS PAGE** (`address.tsx`)

**Elements to Track:**
1. Back button → `elementId: "back_button"`
2. Add address button → `elementId: "add_address"`
3. Select address → `elementId: "select_address_{id}"`
4. Edit address → `elementId: "edit_address_{id}"`
5. Delete address → `elementId: "delete_address_{id}"`
6. Set default → `elementId: "set_default_{id}"`

**Example:**
```typescript
<TrackableButton
  onPress={() => handleSelectAddress(address)}
  elementId={`select_address_${address.id}`}
  elementLabel={`Select ${address.title}`}
  screenName="address"
  metadata={{ address_id: address.id, address_title: address.title }}
>
  <Text>Select</Text>
</TrackableButton>
```

---

### **ADD ADDRESS PAGE** (`add-address.tsx`)

**Elements to Track:**
1. Back button → `elementId: "back_button"`
2. Save button → `elementId: "save_address"`

**Example:**
```typescript
<TrackableButton
  onPress={handleSaveAddress}
  elementId="save_address"
  elementLabel="Save Address"
  screenName="add_address"
  metadata={{ address_title: title, city: city }}
>
  <Text>Save Address</Text>
</TrackableButton>
```

---

### **CHECKOUT PAGE** (`checkout.tsx`)

**Elements to Track:**
1. Back button → `elementId: "back_button"`
2. Select address → `elementId: "select_address_checkout"`
3. Cash on delivery → `elementId: "payment_cash"`
4. Card payment → `elementId: "payment_card"`
5. Place order → `elementId: "place_order"`

**Example:**
```typescript
<TrackableButton
  onPress={handlePlaceOrder}
  elementId="place_order"
  elementLabel="Place Order"
  screenName="checkout"
  metadata={{ 
    total_amount: grandTotal,
    payment_method: selectedPayment,
    items_count: cartItems.length 
  }}
>
  <Text>Place Order</Text>
</TrackableButton>
```

---

### **ORDER CONFIRMATION PAGE** (`order-confirmation.tsx`)

**Elements to Track:**
1. Back to home → `elementId: "back_to_home"`
2. Track order → `elementId: "track_order"`

**Example:**
```typescript
<TrackableButton
  onPress={() => {
    trackNavigation('order_confirmation', 'home');
    router.push('/home');
  }}
  elementId="back_to_home"
  elementLabel="Back to Home"
  screenName="order_confirmation"
>
  <Text>Back to Home</Text>
</TrackableButton>
```

---

## 🎯 Quick Copy-Paste Template

```typescript
// 1. ADD IMPORTS
import { useTracking } from './TrackingContext';
import { TrackableButton } from '../components/TrackableButton';

// 2. ADD HOOK
const { trackClick, trackNavigation } = useTracking();

// 3. REPLACE BUTTONS
<TrackableButton
  style={styles.yourStyle}
  onPress={yourHandler}
  elementId="unique_id"
  elementLabel="Human Readable Label"
  screenName="page_name"
  metadata={{ key: 'value' }}
>
  {/* Your button content */}
</TrackableButton>
```

---

## 📊 Metadata Examples

### Cart Page:
```typescript
metadata: {
  item_id: item.id,
  item_name: item.name,
  item_price: item.price,
  quantity: item.quantity,
  cart_total: getCartTotal()
}
```

### Checkout Page:
```typescript
metadata: {
  total_amount: grandTotal,
  payment_method: 'cash' | 'card',
  items_count: cartItems.length,
  delivery_fee: deliveryFee,
  discount: discount
}
```

### Address Page:
```typescript
metadata: {
  address_id: address.id,
  address_title: address.title,
  city: address.city,
  is_default: address.isDefault
}
```

---

## ✅ Testing Steps

1. Enable tracking in Account settings
2. Navigate to the page
3. Click all tracked elements
4. Go to Analytics page
5. Verify data appears in:
   - Overview tab (total clicks)
   - Top Clicks tab (element list)
   - Screens tab (page name)
   - Recent tab (latest actions)

---

## 🔍 Verify in Supabase

1. Go to Supabase Dashboard
2. Open `user_interactions` table
3. Check for records with:
   - Your `user_id`
   - Correct `screen_name`
   - Correct `element_id`
   - Valid `coordinates_x` and `coordinates_y`
   - Proper `metadata` JSON

---

## 💡 Pro Tips

1. **Use descriptive element IDs**: `add_to_cart_biryani` not `button1`
2. **Include useful metadata**: Restaurant ID, item price, etc.
3. **Track navigation**: Always call `trackNavigation()` before `router.push()`
4. **Test with tracking OFF**: Ensure app works when disabled
5. **Batch similar elements**: Use loops for repeated items

---

## 🚨 Common Mistakes

❌ **Don't do this:**
```typescript
<TouchableOpacity onPress={handleClick}>
```

✅ **Do this:**
```typescript
<TrackableButton 
  onPress={handleClick}
  elementId="button_id"
  elementLabel="Button Label"
  screenName="page_name"
>
```

❌ **Don't forget navigation tracking:**
```typescript
router.push('/cart');
```

✅ **Always track navigation:**
```typescript
trackNavigation('current', 'cart');
router.push('/cart');
```

---

## 📈 Expected Results

After implementing tracking on all pages, you should see:

- **50+ tracked elements** across the app
- **Complete user journeys** in analytics
- **Heatmap data** for all screens
- **Conversion funnel** data (home → restaurant → cart → checkout → confirmation)

---

**Need Help?** Check `TRACKING_IMPLEMENTATION.md` for detailed documentation!
