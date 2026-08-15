import { fail } from '@sveltejs/kit';
import { RESEND_API_KEY, ENQUIRY_FROM } from '$app/env/private';
import { buildEnquiryEmail } from '#lib/server/enquiry-email.js';

// This route has a form action, so it can't be prerendered like the rest of the site.
export const prerender = false;

const REQUIRED = ['name', 'email', 'projectType', 'details'];
const RECIPIENTS = ['haneef@wurks.studio', 'jamalhascientist@gmail.com'];

/**
 * Delivery is deliberately pluggable. With RESEND_API_KEY set, enquiries are
 * emailed; without it, the plain-text version is logged so the form still works
 * in development and nothing is silently swallowed in production.
 */
async function deliver(payload) {
	const from = ENQUIRY_FROM || 'Wurks Studio <enquiries@wurks.studio>';
	const { html, text, subject } = await buildEnquiryEmail(payload);

	if (!RESEND_API_KEY) {
		console.warn('[enquiry] RESEND_API_KEY is not set. Logging the enquiry instead:');
		console.warn(`${subject}\n\n${text}`);
		return { delivered: false };
	}

	const response = await fetch('https://api.resend.com/emails', {
		method: 'POST',
		headers: { authorization: `Bearer ${RESEND_API_KEY}`, 'content-type': 'application/json' },
		body: JSON.stringify({
			from,
			to: RECIPIENTS,
			// Hitting reply in the client goes straight back to the enquirer.
			reply_to: payload.email,
			subject,
			html,
			text
		})
	});

	if (!response.ok) {
		throw new Error(`Resend responded ${response.status}: ${await response.text()}`);
	}

	return { delivered: true };
}

export const actions = {
	default: async ({ request }) => {
		const form = await request.formData();
		const payload = Object.fromEntries(form);

		// Honeypot. Real people leave this hidden field empty.
		if (payload.company_website) return { success: true };

		const missing = REQUIRED.filter((field) => !String(payload[field] ?? '').trim());
		if (missing.length) {
			return fail(400, {
				missing,
				values: payload,
				message: 'Please fill in the required fields.'
			});
		}

		if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(payload.email))) {
			return fail(400, {
				missing: ['email'],
				values: payload,
				message: 'That email address doesn’t look right.'
			});
		}

		try {
			await deliver(payload);
		} catch (error) {
			console.error('[enquiry] delivery failed', error);
			return fail(500, {
				values: payload,
				message:
					'Something went wrong sending that. Please email haneef@wurks.studio directly. Sorry about this.'
			});
		}

		return { success: true };
	}
};
