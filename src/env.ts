import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	ENQUIRY_FROM: {
		description: 'Email address to send enquiries from (based on the domain(s) set up in Resend)'
	},
	RESEND_API_KEY: { description: 'API key for Resend email service' }
});
