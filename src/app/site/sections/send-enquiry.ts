import type { EnquirySubmission } from '../../../../server/src/enquiry-contracts';
export function sendEnquiry(input: EnquirySubmission, testCode?: string): Promise<Response> {
  return fetch(testCode === undefined ? '/api/enquiries' : '/api/enquiries/test', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(testCode === undefined ? {} : { 'X-Form-Test-Code': testCode }),
    },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(20000),
  });
}
