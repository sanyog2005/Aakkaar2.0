export type Inquiry = {
  name: string;
  email: string;
  projectType: string;
  message: string;
};

/**
 * The only place an inbox should be connected.
 * Replace the body with Resend, Formspree, or a route handler.
 * The contact page does not need to change.
 */
export async function submitInquiry(inquiry: Inquiry): Promise<{ ok: true }> {
  void inquiry;
  await new Promise((resolve) => setTimeout(resolve, 700));
  return { ok: true };
}
