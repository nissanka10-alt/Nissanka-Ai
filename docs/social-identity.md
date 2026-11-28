# LinkedIn identity

Gishan Nissanka’s personal LinkedIn is the primary visible social link. Use the shared `FounderLinkedInLink` component for the professional profile, About biography and Speaking credentials. The link uses the same URL as Gishan’s Person `sameAs`.

The official company URL is stored as `organisationLinkedInUrl` in `src/config/entities.ts` and used only in the Organisation entity’s `sameAs`. Visible company links are intentionally deferred until the company page is established. Do not add them to navigation, the footer or page content without approval.
