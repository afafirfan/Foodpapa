# Language Translation Implementation Guide

## Overview
Your FoodPapa app now has a complete language switching system that converts all text between English and Urdu across all three modes (normal, disabled, illiterate).

## What Was Implemented

### 1. Enhanced LanguageContext
- **File**: `app/LanguageContext.tsx`
- **Added translations for**:
  - Account page: General, Change Password, My Addresses, Help & Support, Live Chat, About Us, Terms & Conditions, Privacy Policy, Contact Us, Logout, Delete Account, Change Language, Switch Mode
  - Home pages: Home, Account, Cart, Search, Categories, Popular Near You, All Restaurants, See All, Placed Orders, No orders yet, Order history
  - Common: Save, Cancel, Enter username, Hi, Location (Karachi, Pakistan)

### 2. Updated Pages with Translations

#### Account Page (`app/account.tsx`)
- All section headers (General, Help & Support)
- All menu items (Change Password, My Addresses, Live Chat, etc.)
- All buttons (Save, Cancel, Change Language, Switch Mode)
- Bottom navigation labels

#### Home Pages
- **Normal Mode** (`app/home.tsx`)
- **Disabled Mode** (`app/home-disabled.tsx`)
- **Illiterate Mode** (`app/home-illiterate.tsx`)

All three modes now translate:
- Location text
- Greeting message
- Search placeholder
- Section titles (Categories, Popular Near You, All Restaurants)
- Navigation labels
- Order notifications

## How It Works

### Language Toggle Button
The Urdu button (اردو) in the header of all three modes:
- Click it to switch between English and Urdu
- The button text changes: "اردو" (when in English) ↔ "EN" (when in Urdu)
- All text on the page updates instantly

### Usage in Code
```typescript
// Import the hook
import { useLanguage } from './LanguageContext';

// Use in component
const { t } = useLanguage();

// Translate text
<Text>{t('home')}</Text>  // Shows "Home" or "ہوم"
```

## Adding More Translations

To add new translations:

1. Open `app/LanguageContext.tsx`
2. Add your key-value pairs to both `en` and `ur` objects:

```typescript
const translations = {
  en: {
    // ... existing translations
    yourNewKey: 'Your English Text',
  },
  ur: {
    // ... existing translations
    yourNewKey: 'آپ کا اردو متن',
  },
};
```

3. Use in your component:
```typescript
<Text>{t('yourNewKey')}</Text>
```

## Current Translation Coverage

✅ Account page - Fully translated
✅ Home (Normal mode) - Fully translated
✅ Home (Disabled mode) - Fully translated
✅ Home (Illiterate mode) - Fully translated
✅ Bottom navigation - Fully translated
✅ Order notifications - Fully translated

## Next Steps (Optional)

To extend translations to other pages:
1. Add translations to `LanguageContext.tsx`
2. Import `useLanguage` hook in the page
3. Replace hardcoded text with `t('key')`

Example pages to translate:
- Cart page
- Restaurant details page
- Checkout page
- Order confirmation page
- Address management page
- Chat page
