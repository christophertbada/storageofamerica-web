# Abandoned rental recovery

Approved by Chris on Dec 28, 2026.

## How it works
1. Checkout asks for first name, email and mobile number **first**, before payment.
2. The site sends a `checkout_started` event (facility, unit, price, reserve or rent, contact, text consent) to `LEAD_WEBHOOK_URL`.
3. If the renter finishes, checkout sends `checkout_completed` and the follow-ups stop.
4. If not, the follow-up tool sends:
   - **After 1 hour:** text (only if they checked the text box) and email: "Your 10×10 at Saginaw is still available. Finish in 2 minutes." with a link straight back to that unit.
   - **After 24 hours:** email with the unit, the promo rate, and answers to the top questions (protection can wait 14 days, no deposit, month to month).
   - **After 3 days:** last email offering help by chat, call or text. Nearby locations if the unit is gone.
5. Stop after 3 messages, and stop right away on reply, rental or opt-out.

## Still to decide
- Which tool sends the follow-ups. The old site ran Klaviyo; confirm SOA owns that account. HubSpot also works.
- Whether the 3-day message includes an offer.
- Uniti may be able to send the texts so replies land with the AI agent.

## Rules
- Texts only with the checkbox consent. Every text includes "Reply STOP to opt out."
- No card or ID details are ever sent in these events.
