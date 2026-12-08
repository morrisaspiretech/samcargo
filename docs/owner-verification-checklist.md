# SAM KN CARGO — Owner Verification & Launch Sign-Off Checklist

All items below control public business claims and feature flags in `site_settings` (`/admin/settings`). Until signed off by management, the platform defaults to safe, unverified-free behaviour.

| Code | Area | Question to Resolve | Settings Flag / Field |
|---|---|---|---|
| `OC-01` | Legal identity | Exact registered legal entity name and registration status | `legalEntityName` |
| `OC-02` | Customs licence | Own KRA customs agent licence vs. licensed partner vs. coordination role | `customsLicenceVerified`, `customsRoleStatement` |
| `OC-03` | Service scope | Confirmed active services (export support, sea/air freight, transit) | `enableExportPage`, `enableModePages` |
| `OC-04` | Routes & fleet | Confirmed corridors/countries and owned vs. subcontracted transport | `transportOwnershipMode` |
| `OC-05` | Response workflow | Real post-enquiry workflow & response expectation wording | `responseExpectationNote` |
| `OC-06` | Public tracking | Live shipment reference IDs, milestone update staff, and customer comms | `enablePublicTracking` |
| `OC-07` | WhatsApp & email | Confirm `0797577032` is WhatsApp-registered (`254797577032`) & monitored email | `enableWhatsApp`, `emailAddress` |
| `OC-08` | Office & hours | Full street address, operating hours, and verified Google Maps pin | `officeAddress`, `officeHours`, `enableMapEmbed` |
| `OC-09` | Evidence & proof | Approved operational photos, certificates, and client testimonial permissions | `enableTestimonials` |
| `OC-10` | Privacy & staff | ODPC data-protection contact, retention schedule, and admin user roster | `privacyContactEmail`, `users` |
