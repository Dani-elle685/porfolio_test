# Website content review

Source: `C:/Users/USER/Downloads/Copy of v1_Website_Content_Jerusha_Otieno.docx`

Reviewed the source's 204 non-empty paragraphs (no tables), the structured website content, page markup, navigation, and the rendered page with research outputs expanded.

## Findings and corrections

All 152 original structured content strings matched the source after whitespace normalization. No biography, qualification, impact figure, service description, or research claim was invented or altered.

Restored the document's tagline in the header, Recognition heading, training and speaking summary lines, research-output action label, coaching action label, collaboration/session labels, and the five footer profile/contact labels.

All eight main sections are represented. The main navigation follows the document's stated navigation order. Training formats and speaking formats originally grouped under Profile appear in the dedicated Data & Training and Speaking sections. This changes placement, not content. Cards and tags replace some paragraph and pipe-separated lists. Case, whitespace, arrows, section numbering, and visual line breaks differ in places.

## Deliberate exclusions

- Document scaffolding: SITE NAVIGATION, numbered section markers, Hero, FOOTER, and layout labels.
- The editorial paragraph beginning “Then I would modify the next section…” and “Short description where necessary.” These are drafting notes, not biographical copy or user instructions.
- Bracketed placeholders for publications, conference abstracts, reports, selected engagements, fellowships, scholarships, awards, organisations and years. No real entries are supplied. The Selected Engagements subsection is omitted until entries exist.
- The footer's [Name] placeholder is resolved to Jerusha Otieno, consistent with the supplied filename and existing project identity.
- Redundant summary lead-ins “In short:” and “At-a-glance:” are omitted; their substantive summary content is retained.

## Destinations still required

The source lists LinkedIn, Google Scholar, ORCID, GitHub and Email but supplies no profile URLs or email address. Their footer labels are shown as plain text. The corresponding `footerLinks` entries in `app/content.json` have null destinations.

The source supplies no scheduling or collaboration destination. “Discuss a Collaboration” and “Book a Session” are non-interactive text. “Book a Coaching Session” and “Speaking Enquiries” lead to the Work With Me section; they do not submit or book anything. The research-output action expands the supplied research contribution descriptions, not an invented bibliography.

## Verification

- Compared each original structured content string against the DOCX text.
- Compared source paragraphs against browser-rendered text, expanding research outputs first. Remaining unmatched passages were manually accounted for above (including pipe-separated lists rendered as separate items).
- Production build, TypeScript checks, and lint pass after corrections.

The site's substantive content is equivalent to the supplied document, with the presentation differences and missing destinations explicitly noted above. It is not a literal reproduction of draft placeholders or an operational booking/contact service.
