import { fail } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

// This route has a form action, so it can't be prerendered like the rest of the site.
export const prerender = false;

const REQUIRED = ['name', 'email', 'projectType', 'details'];

/**
 * Delivery is deliberately pluggable. With RESEND_API_KEY set, enquiries are
 * emailed; without it, they're logged so the form still works in development and
 * nothing is silently swallowed in production.
 */
async function deliver(payload) {
	const key = env.RESEND_API_KEY;
	const to = env.ENQUIRY_TO || 'haneef@wurks.studio';
	const from = env.ENQUIRY_FROM || 'Wurks Studio <enquiries@wurks.studio>';

	const lines = [
		`Name: ${payload.name}`,
		`Email: ${payload.email}`,
		payload.phone && `Phone: ${payload.phone}`,
		payload.company && `Company: ${payload.company}`,
		'',
		`Project type: ${payload.projectType}`,
		`Budget: ${payload.budget || 'not stated'}`,
		`Timeline: ${payload.timeline || 'not stated'}`,
		payload.website && `Existing site: ${payload.website}`,
		'',
		'Details:',
		payload.details
	].filter(Boolean);

	if (!key) {
		console.warn('[enquiry] RESEND_API_KEY is not set. Logging the enquiry instead:');
		console.warn(lines.join('\n'));
		return { delivered: false };
	}

	const response = await fetch('https://api.resend.com/emails', {
		method: 'POST',
		headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
		body: JSON.stringify({
			from,
			to: [to],
			reply_to: payload.email,
			subject: `New enquiry: ${payload.projectType} from ${payload.name}`,
			text: lines.join('\n')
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
