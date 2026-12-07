/**
 * Delivery within India: free at or above FREE_DELIVERY_FROM (in rupees), a
 * flat DELIVERY_CHARGE below it. These mirror the shipping rates in Shopify
 * (General profile → Domestic: "Free delivery" from ₹799, "Standard delivery"
 * ₹89 up to ₹798.99), which decide what checkout actually charges: change
 * both together.
 */
export const FREE_DELIVERY_FROM = 799
export const DELIVERY_CHARGE = 89

/** The promise, as the site words it everywhere. */
export const freeDeliveryLine = `Free delivery on orders of ₹${FREE_DELIVERY_FROM} and above`
