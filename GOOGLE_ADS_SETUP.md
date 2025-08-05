# Google Ads Conversion Tracking Implementation

This document explains how Google Ads conversion tracking has been implemented in your YeehaaBox Shopify Hydrogen application.

## What's Been Implemented

### 1. Google Ads Tag Configuration
- **Google Tag ID**: `G-RNBRNXSL70` (already existing for Analytics)
- **Google Ads ID**: `AW-17420998179` (newly added)
- **Conversion ID**: `AW-17420998179/Q2rGCMelj_4aEKOs_fJA`

### 2. Files Modified

#### `app/components/PageLayout.tsx`
- Added Google Ads configuration to existing gtag setup
- Now includes both Analytics and Ads tracking

#### `app/lib/analytics.ts`
- Added TypeScript declarations for gtag
- Added `trackGoogleAdsConversion()` function
- Added `trackPurchase()` function for complete order tracking

#### `app/components/CartSummary.tsx`
- Added conversion tracking when "Continue to Checkout" is clicked
- Tracks the checkout begin event to Google Ads

#### `app/entry.server.tsx`
- Updated Content Security Policy to allow Google Ads domains
- Added `https://www.googleadservices.com` for conversion tracking

### 3. New Routes Created

#### `app/routes/($locale).order-status.tsx`
- Dedicated page for tracking completed orders
- Accepts URL parameters: `order_token`, `order_id`, `order_number`, `total`, `currency`
- Automatically tracks purchase conversions with order details

#### `app/routes/($locale).thank-you.tsx`
- Simple thank you page that tracks basic conversions
- Can be used as a fallback conversion tracking page

## How It Works

### Checkout Begin Tracking
When a customer clicks "Continue to Checkout" in the cart:
1. Shopify's built-in analytics tracks the `checkout_began` event
2. Google Ads conversion is triggered simultaneously
3. Customer is redirected to Shopify's checkout process

### Purchase Completion Tracking
After a customer completes a purchase on Shopify:
1. Customer can be redirected to `/order-status` or `/thank-you`
2. The page automatically tracks the conversion to Google Ads
3. Order details (if available) are included in the tracking

## Shopify Configuration Required

To complete the setup, you need to configure Shopify to redirect customers to your conversion tracking pages after purchase:

### Option 1: Order Status URL (Recommended)
Configure Shopify to redirect to:
```
https://yourdomain.com/order-status?order_number={{order_number}}&total={{total_price}}&currency={{currency}}
```

### Option 2: Simple Thank You Page
Configure Shopify to redirect to:
```
https://yourdomain.com/thank-you
```

### How to Configure in Shopify Admin:
1. Go to **Settings > Checkout and accounts**
2. In the **Order status page** section
3. Set **Additional scripts** or configure the **Order confirmation page**
4. Add JavaScript to redirect or track conversions

## Testing the Implementation

### 1. Test Checkout Begin Tracking
1. Add items to cart
2. Open browser developer tools > Network tab
3. Click "Continue to Checkout"
4. Look for calls to `google-analytics.com` or `googleads.g.doubleclick.net`

### 2. Test Purchase Completion
1. Visit `/order-status?order_number=TEST123&total=99.99&currency=AUD`
2. Check browser developer tools for conversion tracking calls
3. Alternatively, visit `/thank-you` for basic conversion tracking

### 3. Google Ads Verification
1. Go to Google Ads dashboard
2. Navigate to **Tools & Settings > Measurement > Conversions**
3. Find your conversion action
4. Check for recent conversions in the data

## Tracking Functions Available

### `trackGoogleAdsConversion(transactionId?, value?, currency?)`
Tracks a basic conversion to Google Ads:
```typescript
trackGoogleAdsConversion('ORDER123', 99.99, 'AUD');
```

### `trackPurchase(orderData)`
Tracks a complete purchase with order details:
```typescript
trackPurchase({
  orderNumber: 'ORDER123',
  totalPrice: { amount: '99.99', currencyCode: 'AUD' },
  lineItems: [...]
});
```

## Important Notes

1. **Transaction ID**: Always include unique transaction IDs to prevent duplicate conversions
2. **Value Tracking**: Include actual order values for better ROI reporting
3. **Currency**: Set the correct currency (defaults to AUD)
4. **Testing**: Use Google Ads' conversion preview tool to verify implementation
5. **Privacy**: Ensure compliance with privacy laws in your region

## Troubleshooting

### Conversions Not Showing
1. Check browser developer tools for JavaScript errors
2. Verify Content Security Policy allows Google domains
3. Ensure Google Ads account has the correct conversion ID
4. Test with Google Tag Assistant browser extension

### Multiple Conversions
1. Ensure transaction IDs are unique
2. Check that conversion tracking only fires once per order
3. Verify customers aren't refreshing thank you pages

## Next Steps

1. Configure Shopify to redirect to your tracking pages
2. Test the implementation with real orders
3. Monitor Google Ads conversion data
4. Adjust conversion values and attribution as needed
5. Consider setting up enhanced ecommerce tracking for more detailed analytics
