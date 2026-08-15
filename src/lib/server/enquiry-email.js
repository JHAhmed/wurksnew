import { render } from 'emailmd';

/**
 * Builds the enquiry notification email.
 *
 * emailmd takes markdown and produces email-safe HTML (MJML under the hood),
 * plus a plain-text alternative for the text/plain MIME part. That means the
 * template below stays readable and editable without anyone touching table
 * layouts or Outlook workarounds.
 */

/** Studio palette, translated to the theme keys emailmd exposes. */
const theme = {
	brandColor: '#5809fc',
	headingColor: '#14130f',
	bodyColor: '#5c584f',
	backgroundColor: '#f7f6f3',
	contentColor: '#ffffff',
	cardColor: '#f2f0ea',
	buttonColor: '#14130f',
	buttonTextColor: '#f7f6f3',
	secondaryColor: '#d0cabe',
	secondaryTextColor: '#14130f',
	fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
	fontSize: '16px',
	lineHeight: '1.6',
	contentWidth: '600px',
	borderRadius: '10px'
};

/**
 * Enquiry text is written by a stranger on the internet and dropped straight
 * into a markdown document, so neutralise anything that would otherwise be
 * parsed as syntax. Without this a stray `#` or `|` reflows the whole email.
 */
function escapeMarkdown(value) {
	return String(value ?? '')
		.replace(/([\\`*_{}[\]()#+\-.!|>~])/g, '\\$1')
		.trim();
}

/** Renders free text as a blockquote, keeping the author's line breaks. */
function asQuote(value) {
	const body = String(value ?? '').trim();
	if (!body) return '_No details given._';

	return body
		.split(/\r?\n/)
		.map((line) => `> ${escapeMarkdown(line) || ''}`)
		.join('\n> \n');
}

function row(label, value) {
	if (!value) return null;
	return `| ${label} | ${escapeMarkdown(value)} |`;
}

export async function buildEnquiryEmail(payload) {
	const name = escapeMarkdown(payload.name);
	const firstName = name.split(' ')[0] || 'them';
	const email = String(payload.email ?? '').trim();

	const rows = [
		row('Project', payload.projectType),
		row('Budget', payload.budget || 'Not stated'),
		row('Timeline', payload.timeline || 'Not stated'),
		row('Existing site', payload.website)
	].filter(Boolean);

	const contactLines = [
		`**${name}**`,
		payload.company ? escapeMarkdown(payload.company) : null,
		`[${escapeMarkdown(email)}](mailto:${encodeURI(email)})`,
		payload.phone ? escapeMarkdown(payload.phone) : null
	]
		.filter(Boolean)
		.join('  \n');

	const markdown = `---
preheader: "${escapeMarkdown(payload.projectType)} enquiry from ${name}"
---

::: header
**Wurks Studio**
:::

# New enquiry

::: callout compact
${contactLines}
:::

## The brief

|  |  |
| :--- | :--- |
${rows.join('\n')}

## In their words

${asQuote(payload.details)}

[Reply to ${firstName}](mailto:${encodeURI(email)}){button}

::: footer
Sent by the enquiry form at wurks.studio
:::
`;

	const { html, text } = await render(markdown, { theme, breaks: true });

	return {
		html,
		text,
		subject: `New enquiry: ${payload.projectType} from ${payload.name}`
	};
}
