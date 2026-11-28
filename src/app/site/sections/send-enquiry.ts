import type { EnquirySubmission } from '../../../../server/src/enquiry-contracts';
export function sendEnquiry(input: EnquirySubmission): Promise<Response> {
  return fetch('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(20000),
  });
}
