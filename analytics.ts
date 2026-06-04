// Simple Analytics Utility
// Ready to plug into PostHog, Mixpanel, or any provider

export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  // Example: PostHog
  // if (typeof window !== 'undefined' && (window as any).posthog) {
  //   (window as any).posthog.capture(eventName, properties);
  // }

  // Fallback / Development
  console.log(`[Analytics] ${eventName}`, properties || '');
};

// Key Events to Track
export const AnalyticsEvents = {
  LANDING_VIEWED: 'landing_viewed',
  INTAKE_STARTED: 'intake_started',
  INTAKE_SUBMITTED: 'intake_submitted',
  CHECKOUT_INITIATED: 'checkout_initiated',
  REPORT_VIEWED: 'report_viewed',
  PDF_DOWNLOADED: 'pdf_downloaded',
  ADMIN_VIEWED: 'admin_viewed',
};
