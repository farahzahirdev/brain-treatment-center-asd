# Brain Treatment Center: Autism (ASD) Landing Page

Paid-ad landing page for EEG-guided MeRT® for autism, aimed at parents near Newport Beach. Lists both clinics, Newport Beach first. The TRICARE page is the sibling `brain-treatment-center-tricare` project.

- `src/content/copy.ts`: page copy, CTAs and form settings.
- `src/lib/constants.ts`: clinic addresses, phone numbers and maps.

## Content rules

- No insurance, TRICARE or coverage messaging.
- MeRT for autism is off-label. Keep that disclosure on the page.

## Form

Uses the shared GoHighLevel TMS form, which also asks for insurance and antidepressant history. When an autism form exists, replace `form` in `copy.ts` with its id, name and height.

## Develop

    npm install
    npm run dev
    npm run build
