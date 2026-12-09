# Hotel Maheshwaram Palace Website — Requirements

## 1. Project overview
Develop a premium, responsive website for **Hotel Maheshwaram Palace** in Sitamarhi, Bihar, India. Use the owner-confirmed Google Maps link for directions. The public spelling and formatting of the detailed street address are **Pending Client Confirmation**.

The website should introduce the property, present only verified accommodation and facilities, and help visitors send enquiries.

Use the [facts register](confirmed-hotel-facts.md) for current hotel facts. Refer to the [discovery summary](client-discovery-summary.md) for historical form evidence and follow-ups.

## 2. Scope and commercial boundary
**Phase 1 is an enquiry-based hotel information website.** Wider digital setup entries from the client discovery form are subject to the signed scope.

Phase 1 website work:
- Website planning, UI and implementation.
- Seven approved primary pages with responsive desktop, tablet, and mobile layouts.
- English-only launch with content and components organized to support Hindi later. Hindi translations, a language selector, and internationalisation dependencies are outside Phase 1.
- The approved [Contemporary Premium design system](design-guidelines.md).
- Approved hotel information and accommodation presentation.
- Facilities and services content, including the confirmed meeting space.
- Gallery when authentic, approved property photographs are available.
- Guest Reviews with genuine content approved for publication.
- Location and map directions using the owner-confirmed pin.
- Approved WhatsApp and email contact, with a calling action after separate confirmation. Enquiry form delivery requires Nikosta's approval of the method and routing.
- Technical SEO foundations, accessibility and performance considerations.

Excluded from Phase 1 are a live room inventory, online booking engine, payment gateway or online payment processing, hotel management software, a separate backend or database, and unapproved third-party integrations. Enquiry actions communicate interest in a stay or facility.

The following require separate written approval:
- OTA account creation/management or listing publication on Airbnb, Booking.com, MakeMyTrip, Cleartrip or other platforms.
- Social media account setup or ongoing posting/management.
- Influencer marketing or paid advertisements.
- Professional photography.
- Google Business Profile creation, verification or ongoing management.
- Domain, hosting or business email subscriptions/purchases.
- Digital guest welcome page/QR system if not included in the signed Phase 1 agreement.
- Formal conference, wedding, or event venue pages. These also require client confirmation of the offering.
- Analytics integration or tracking unless included in the approved scope.

Nikosta alone handles production operations, hosting, DevOps, deployment, and release.

Nikosta service fee in the project brief: ₹18,000. Third-party expenses (domain, hosting, email subscriptions and other external charges) are separate and require client approval. The signed agreement is the controlling commercial document.

## 3. Source of truth and accuracy
- Direct owner confirmations in the facts register supersede older notes and ambiguous form entries.
- Confirmed accommodation includes ground plus three floors, four rooms, and five fully furnished 2 BHK flats. The maximum is eight guests per flat.
- Do not infer checkbox selections from the plain-text form export.
- Do not invent room categories, bed types, bathroom types, AC, Wi-Fi, amenities, prices, policies, menu/cuisine, hours, event capacity, equipment, reviews, ratings, contact permissions, or local distances.
- Mark unresolved details **Pending Client Confirmation**. Omit them and all internal placeholders from public copy, metadata, and structured data.

## 4. Intended audiences
- People searching for accommodation in Sitamarhi.
- Families and individual travellers.
- Guests considering rooms or flats.
- Guests enquiring about conducting a meeting at the property.
- Visitors looking for verified location and contact information.

## 5. Website information architecture
The approved Phase 1 sitemap contains exactly seven primary pages:
1. Home
2. Stay
3. Facilities
4. Gallery
5. Guest Reviews
6. Location
7. Contact

Integrate About content into Home and verified destination-guide content into Location. Defer the FAQ. Keep meeting space under Facilities. Header, navigation, footer, and enquiry actions are shared elements. Additional primary pages require Nikosta's approval. See the [page plan](website-structure.md) for the routes and publication conditions.

## 6. Functional requirements

### 6.1 Home
- Clear introduction using approved property name and positioning.
- Include the approved property introduction and relevant About content on Home.
- Hero with authentic property imagery when available and approved.
- Primary enquiry CTA.
- Previews of verified accommodation and confirmed facilities.
- Include Gallery and Guest Reviews previews when approved content is available, and a location preview using the confirmed city and map link.
- No fabricated awards, review ratings, occupancy claims, discounts or superlatives.

### 6.2 Accommodation
- Use Rooms and Flats as the initial groups. Show the four rooms and five fully furnished 2 BHK flats, with a maximum of eight guests per flat.
- Show the confirmed check-in time of **12:00 PM (noon)** and check-out time of **11:00 AM**. Other policy wording is **Pending Client Confirmation**.
- Room categories, room occupancy, bed and bathroom types, unit-specific amenities, rates, and availability are **Pending Client Confirmation**. Add details only once confirmed and approved.
- Provide an enquiry action; do not imply live availability or instant booking.

### 6.3 Facilities and services
- Use the confirmed list in the facts register, including parking, reception/help desk, kitchen, sofa, refrigerator, lift, food service, power backup, and meeting space.
- Charges, hours, per-unit facilities, and other service terms are **Pending Client Confirmation**. Use the confirmed service names at property level.
- Do not display checkbox options as available services merely because they appear in the form.

### 6.4 Meeting space
- State that guests can conduct meetings at the property. An approved general enquiry action can support questions about the space.
- Meeting capacity, equipment, setup, availability, and formal conference, wedding, or event offerings are **Pending Client Confirmation**. Omit unsupported claims and dedicated event or conference pages from the initial plan.

### 6.5 Gallery
- Use actual property photographs supplied/approved by the client.
- Optimise image sizes and formats.
- Do not represent stock photos or AI-generated images as actual rooms/property.

### 6.6 Reviews and feedback
- Review ratings, counts, content, links, and permissions are **Pending Client Confirmation**.
- Display genuine testimonials only after the client approves exact content and use.
- External review links require a verified URL.
- Do not invent ratings, review counts, guest identities or feedback.

### 6.7 Location
- Use Sitamarhi, Bihar, India and the [owner-confirmed map pin](https://maps.app.goo.gl/LKcBwA5hMfRDqbTT9) for directions. If an embed is included, verify that it resolves to the same location. Add the detailed street address after its public wording is verified.
- Incorporate relevant destination-guide information using verified public facts and reliable sources. Verify landmarks, distances, and travel estimates before publishing.
- Railway station pickup/drop and its terms are **Pending Client Confirmation**. Omit the service and any unconfirmed transport partnerships.

### 6.8 Contact
- Use `7779957588` for WhatsApp only. The primary calling number is **Pending Client Confirmation**, so omit call links and telephone structured data.
- Publish `maheshwaram2026@gmail.com` as the official hotel email. Exclude the historical form address from public pages, contact components, metadata, and structured data.
- Enable the enquiry form only after the approvals in §7. Omit unconfirmed cancellation, refund, child, pet, visitor, couple, smoking, alcohol, local-ID, and advance-payment policies across the site.

## 7. Enquiry form
Potential fields, subject to owner approval:
- Guest name
- Contact number
- Email (optional)
- Enquiry type (room, flat, meeting space, or other, where relevant)
- Check-in and check-out dates, where relevant
- Number of guests (the eight-guest limit applies to a single flat)
- Preferred accommodation
- Message

Requirements:
- Validate inputs and provide accessible labels.
- Show clear success/error feedback.
- Protect against spam.
- Enable form delivery only after Nikosta approves the delivery method, recipient and non-production test destination. The public email and WhatsApp actions are independently approved contact channels.
- Do not claim a reservation is confirmed when an enquiry is submitted.
- Collect only necessary personal information. Agree on who receives and handles submissions before enabling delivery. Use synthetic data for form verification.

## 8. Non-functional requirements
### Performance
- Optimised authentic imagery, responsive image delivery, lazy-load non-critical images.
- Minimise unnecessary scripts and dependencies.
- Avoid layout shifts and blocking resources.

### Responsive design
- Mobile-first support for small/large mobile, tablet, laptop and desktop.
- No horizontal overflow or inaccessible mobile navigation.

### Accessibility
- Semantic HTML, keyboard navigation, visible focus, proper labels, useful alt text and sufficient contrast.
- Respect reduced-motion preferences.

### SEO
- Unique page titles and meta descriptions.
- Logical heading hierarchy and descriptive URLs.
- Sitemap/robots configuration as appropriate.
- Use verified facts and approved contact channels in English metadata and structured data.
- No guaranteed ranking/traffic claims.

### Security and privacy
- No secrets in repository or frontend code.
- Validate and safely handle enquiry form input.
- Do not collect unnecessary personal data.
- No production credentials or real guest data in development.

## 9. Acceptance criteria
- Deliver the seven approved primary pages. Approved photographs and genuine reviews are release dependencies for Gallery and Guest Reviews. Keep their routes, navigation links, and previews unpublished while the required content is pending. A launch with either page deferred requires a scope decision from Nikosta.
- Responsive behaviour is verified across representative screen sizes.
- Pages, navigation, form labels, and metadata use English. Set the document language to `en`. The launch has no language selector, Hindi routes, or Hindi translations.
- All public hotel facts are client-confirmed and approved.
- No unverified checkbox items, policies, room features or testimonials are presented as facts.
- Verify that published WhatsApp and email links use the approved destinations. Where calling is included, use a separately confirmed calling number. Check that the historical form email is absent from all public surfaces.
- If enquiry form delivery is enabled, verify validation, feedback, and routing with synthetic submissions to an approved test destination.
- Check that the directions link and any map embed resolve to the owner-confirmed pin. Publish gallery photos, reviews, and additional policies only when approved.
- Run applicable accessibility, performance, SEO, security, and content checks. Report outcomes and any blocked checks.
- Nikosta reviews and approves before release.

## 10. Open items
Use the [facts register](confirmed-hotel-facts.md) and [discovery follow-ups](client-discovery-summary.md#12-priority-client-follow-up-list) to track **Pending Client Confirmation** items. Early design can proceed with internal placeholders. Resolve only the inputs needed for each approved feature before enabling it.

## 11. Frontend architecture

Build on the existing Next.js 16 App Router project in `website-code/` using React, strict TypeScript, Tailwind CSS, ESLint, and Node.js. Keep the existing Turbopack CSS setup and lockfile as the baseline.

| Path | Responsibility |
|---|---|
| `src/app/` | The seven approved routes, shared layouts, global styles, and page metadata. |
| `src/components/` | Shared site shell, enquiry actions, stay and facility cards, gallery, directions, and contact UI. |
| `src/content/` | Structured approved hotel facts, route and navigation data, and English copy. Keep copy separate from reusable presentation so Hindi can be added in a future phase. |
| `src/lib/` | Shared utilities where needed, such as building approved contact URLs. |
| `public/assets/` | Approved web-ready assets listed in the [asset register](../project-assets/asset-register.md). |

Prefer Server Components for layout, pages, and content. Use Client Components where browser interaction requires them, such as the mobile menu or an approved gallery interaction. Keep approved facts consistent across visible content and metadata. Follow the [implementation sequence](project-workflow.md#10-implementation-sequence).
