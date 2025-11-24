import React, { createContext, useContext, useState } from 'react';

interface LanguageContextType {
  language: 'en' | 'ur';
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    home: 'Home',
    account: 'Account',
    cart: 'Cart',
    search: 'Search restaurants or dishes...',
    categories: 'Categories',
    popular: 'Popular Near You',
    allRestaurants: 'All Restaurants',
    seeAll: 'See All',
    placedOrders: 'Placed Orders',
    noOrders: 'No orders yet',
    orderHistory: 'Your placed orders will appear here',
    general: 'General',
    changePassword: 'Change Password',
    myAddresses: 'My Addresses',
    helpSupport: 'Help & Support',
    liveChat: 'Live Chat',
    aboutUs: 'About Us',
    termsConditions: 'Terms & Conditions',
    privacyPolicy: 'Privacy Policy',
    contactUs: 'Contact Us',
    logout: 'Logout',
    deleteAccount: 'Delete Account',
    changeLanguage: 'Change Language',
    switchMode: 'Switch Mode',
    save: 'Save',
    cancel: 'Cancel',
    enterUsername: 'Enter username',
    hi: 'Hi',
    location: 'Karachi, Pakistan',
    // Restaurant screen
    menu: 'Menu',
    addToCart: 'Add to Cart',
    reviews: 'Reviews',
    deliveryTime: 'Delivery Time',
    // Cart screen
    yourCart: 'Your Cart',
    emptyCart: 'Your cart is empty',
    startShopping: 'Start adding items to your cart',
    subtotal: 'Subtotal',
    deliveryFee: 'Delivery Fee',
    total: 'Total',
    discount: 'Discount',
    proceedToCheckout: 'Proceed to Checkout',
    remove: 'Remove',
    // Checkout screen
    checkout: 'Checkout',
    deliveryAddress: 'Delivery Address',
    selectAddress: 'Select Address',
    addNewAddress: 'Add New Address',
    paymentMethod: 'Payment Method',
    cashOnDelivery: 'Cash on Delivery',
    cardPayment: 'Card Payment',
    placeOrder: 'Place Order',
    orderSummary: 'Order Summary',
    // Order confirmation
    orderPlaced: 'Order Placed Successfully!',
    orderNumber: 'Order Number',
    estimatedDelivery: 'Estimated Delivery',
    trackOrder: 'Track Order',
    backToHome: 'Back to Home',
    // Address screen
    addresses: 'My Addresses',
    addAddress: 'Add Address',
    editAddress: 'Edit Address',
    deleteAddress: 'Delete Address',
    setDefault: 'Set as Default',
    selectDeliveryAddress: 'Select Delivery Address',
    noAddressSaved: 'No address saved yet',
    addFirstAddress: 'Add your first delivery address',
    default: 'Default',
    // Add address form
    addressTitle: 'Address Title',
    fullAddress: 'Full Address',
    city: 'City',
    postalCode: 'Postal Code',
    phoneNumber: 'Phone Number',
    saveAddress: 'Save Address',
    enterTitle: 'Enter title (e.g., Home, Office)',
    enterFullAddress: 'Enter full address',
    enterCity: 'Enter city',
    enterPostalCode: 'Enter postal code',
    enterPhone: 'Enter phone number',
    // Common
    add: 'Add',
    edit: 'Edit',
    delete: 'Delete',
    confirm: 'Confirm',
    yes: 'Yes',
    no: 'No',
    ok: 'OK',
    close: 'Close',
    back: 'Back',
    next: 'Next',
    done: 'Done',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
  },
  ur: {
    home: 'ہوم',
    account: 'اکاؤنٹ',
    cart: 'کارٹ',
    search: 'ریستوراں یا کھانے تلاش کریں...',
    categories: 'اقسام',
    popular: 'آپ کے قریب مشہور',
    allRestaurants: 'تمام ریستوراں',
    seeAll: 'سب دیکھیں',
    placedOrders: 'آرڈرز',
    noOrders: 'ابھی کوئی آرڈر نہیں',
    orderHistory: 'آپ کے آرڈرز یہاں نظر آئیں گے',
    general: 'عام',
    changePassword: 'پاس ورڈ تبدیل کریں',
    myAddresses: 'میرے پتے',
    helpSupport: 'مدد اور سپورٹ',
    liveChat: 'لائیو چیٹ',
    aboutUs: 'ہمارے بارے میں',
    termsConditions: 'شرائط و ضوابط',
    privacyPolicy: 'رازداری کی پالیسی',
    contactUs: 'ہم سے رابطہ کریں',
    logout: 'لاگ آؤٹ',
    deleteAccount: 'اکاؤنٹ حذف کریں',
    changeLanguage: 'زبان تبدیل کریں',
    switchMode: 'موڈ تبدیل کریں',
    save: 'محفوظ کریں',
    cancel: 'منسوخ کریں',
    enterUsername: 'صارف نام درج کریں',
    hi: 'ہیلو',
    location: 'کراچی، پاکستان',
    // Restaurant screen
    menu: 'مینو',
    addToCart: 'کارٹ میں شامل کریں',
    reviews: 'ریویوز',
    deliveryTime: 'ڈلیوری ٹائم',
    // Cart screen
    yourCart: 'آپ کی کارٹ',
    emptyCart: 'آپ کی کارٹ خالی ہے',
    startShopping: 'اپنی کارٹ میں اشیاء شامل کرنا شروع کریں',
    subtotal: 'سب ٹوٹل',
    deliveryFee: 'ڈلیوری فیس',
    total: 'کل',
    discount: 'ریباط',
    proceedToCheckout: 'چیک آؤٹ پر جائیں',
    remove: 'ہٹائیں',
    // Checkout screen
    checkout: 'چیک آؤٹ',
    deliveryAddress: 'ڈلیوری ایڈریس',
    selectAddress: 'ایڈریس منتخب کریں',
    addNewAddress: 'نیا ایڈریس شامل کریں',
    paymentMethod: 'ادائیگی کا طریقہ',
    cashOnDelivery: 'ڈلیوری پر نقد',
    cardPayment: 'کارڈ سے ادائیگی',
    placeOrder: 'آرڈر دیں',
    orderSummary: 'آرڈر کا خلاصہ',
    // Order confirmation
    orderPlaced: 'آرڈر کامیابی سے دیا گیا!',
    orderNumber: 'آرڈر نمبر',
    estimatedDelivery: 'متوقع ڈلیوری',
    trackOrder: 'آرڈر ٹریک کریں',
    backToHome: 'ہوم پر واپس',
    // Address screen
    addresses: 'میرے پتے',
    addAddress: 'پتہ شامل کریں',
    editAddress: 'پتہ تبدیل کریں',
    deleteAddress: 'پتہ حذف کریں',
    setDefault: 'ڈیفالٹ بنائیں',
    selectDeliveryAddress: 'ڈلیوری ایڈریس منتخب کریں',
    noAddressSaved: 'ابھی کوئی پتہ محفوظ نہیں',
    addFirstAddress: 'اپنا پہلا ڈلیوری پتہ شامل کریں',
    default: 'ڈیفالٹ',
    // Add address form
    addressTitle: 'پتے کا عنوان',
    fullAddress: 'مکمل پتہ',
    city: 'شہر',
    postalCode: 'پوسٹل کوڈ',
    phoneNumber: 'فون نمبر',
    saveAddress: 'پتہ محفوظ کریں',
    enterTitle: 'عنوان درج کریں (مثلاً گھر، دفتر)',
    enterFullAddress: 'مکمل پتہ درج کریں',
    enterCity: 'شہر درج کریں',
    enterPostalCode: 'پوسٹل کوڈ درج کریں',
    enterPhone: 'فون نمبر درج کریں',
    // Common
    add: 'شامل کریں',
    edit: 'تبدیل کریں',
    delete: 'حذف کریں',
    confirm: 'تصدیق کریں',
    yes: 'ہاں',
    no: 'نہیں',
    ok: 'ٹھیک ہے',
    close: 'بند کریں',
    back: 'واپس',
    next: 'اگلا',
    done: 'مکمل',
    loading: 'لوڈ ہو رہا ہے...',
    error: 'غلطی',
    success: 'کامیاب',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<'en' | 'ur'>('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ur' : 'en');
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
