import { links } from '../data/site';

/** First-touch campaign params kept for the browser tab so internal navigation keeps external attribution. */
export type Campaign = { source: string; medium: string; campaign: string };

const KEY = 'gemma_campaign';

/** Saves incoming `utm_*` params (if any) and returns the tab's campaign, or null when the visit is untagged. */
export function getCampaign(search: string = location.search): Campaign | null {
  const params = new URLSearchParams(search);
  const source = params.get('utm_source');
  if (source) {
    const fresh: Campaign = {
      source,
      medium: params.get('utm_medium') || '',
      campaign: params.get('utm_campaign') || '',
    };
    try {
      sessionStorage.setItem(KEY, JSON.stringify(fresh));
    } catch {
      // Storage unavailable (privacy mode); still use the fresh campaign for this page.
    }
    return fresh;
  }
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Campaign) : null;
  } catch {
    return null;
  }
}

/** Google Play link whose install referrer credits the visitor's external campaign (else `gemma.vet`). */
export function playStoreUrl(campaign: Campaign | null, placement: string): string {
  const ref = new URLSearchParams();
  ref.set('utm_source', campaign?.source || 'gemma.vet');
  ref.set('utm_medium', campaign?.medium || 'referral');
  if (campaign?.campaign) ref.set('utm_campaign', campaign.campaign);
  if (placement) ref.set('utm_content', placement);
  return `${links.googlePlay}&referrer=${encodeURIComponent(ref.toString())}`;
}

/** Builds an App Store Analytics campaign link (`pt` provider token + `ct` campaign token, max 40 chars). */
export function appStoreUrl(campaign: Campaign | null, placement: string): string {
  const url = new URL(links.appStore);
  const ct = [campaign?.source || 'gemma.vet', campaign?.campaign, placement].filter(Boolean).join('-').slice(0, 40);
  url.searchParams.set('pt', links.appStoreProviderToken);
  url.searchParams.set('ct', ct);
  url.searchParams.set('mt', '8');
  return url.toString();
}
