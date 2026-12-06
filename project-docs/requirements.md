# Hotel Maheshwaram Palace Website — Requirements

## 1. Project overview
Develop a premium, responsive website for **Hotel Maheshwaram Palace** in Sitamarhi, Bihar, India. Use the owner-confirmed Google Maps link for directions. The public spelling and formatting of the detailed street address are **Pending Client Confirmation**.

The website should introduce the property, present only verified accommodation and facilities, and help visitors send enquiries.

Use the [facts register](confirmed-hotel-facts.md) for current hotel facts. Refer to the [discovery summary](client-discovery-summary.md) for historical form evidence and follow-ups.

## 2. Scope and commercial boundary
**Phase 1 is website development only.** The client discovery form collects information about wider digital setup, but it does not automatically add those services to the contracted scope.

Phase 1 website work:
- Website planning, UI and implementation.
- Responsive English/Hindi website experience.
- Approved hotel information and accommodation presentation.
- Facilities and services content, including the confirmed meeting space.
- Gallery when authentic, approved property photographs are available.
- Guest reviews section only when genuine content and permission are available.
- Location and directions using the owner-confirmed map pin.
- Approved WhatsApp and email contact, with a calling action after separate confirmation and enquiry form delivery after Nikosta approves routing.
- Technical SEO foundations, accessibility and performance considerations.

Not included unless separately approved in writing:
- OTA account creation/management or listing publication on Airbnb, Booking.com, MakeMyTrip, Cleartrip or other platforms.
- Social media account setup or ongoing posting/management.
- Influencer marketing or paid advertisements.
- Professional photography.
- Google Business Profile creation, verification or ongoing management.
- Domain, hosting or business email subscriptions/purchases.
- Hotel management software, booking engine, live room inventory, payment gateway or online payment processing.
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
The planned sections are:
1. Home
2. Stay / Accommodation
3. Facilities & Amenities
4. About
5. Destination & Local Guide
6. Gallery (with approved property photos)
7. Guest Reviews (with approved genuine content)
8. Location / Contact
9. FAQ (with confirmed answers)
10. Footer

Place the meeting space under Facilities & Amenities. See `website-structure.md` for page-level detail.

## 6. Functional requirements

### 6.1 Home
- Clear introduction using approved property name and positioning.
- Hero with authentic property imagery when available and approved.
- Primary enquiry CTA.
- Previews of verified accommodation and confirmed facilities.
- Gallery preview when approved imagery is available and a location preview using the confirmed city and map link.
- No fabricated awards, review ratings, occupancy claims, discounts or superlatives.

### 6.2 Accommodation
- Use Rooms and Flats as the initial groups. Show the four rooms and five fully furnished 2 BHK flats, with a maximum of eight guests per flat.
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

### 6.7 Location and contact
- Use Sitamarhi, Bihar, India and the [owner-confirmed map pin](https://maps.app.goo.gl/LKcBwA5hMfRDqbTT9) for directions. If an embed is included, verify that it resolves to the same location. Add the detailed street address after its public wording is verified.
- Use `7779957588` for WhatsApp only. The primary calling number is **Pending Client Confirmation**, so omit call links and telephone structured data.
- Publish `maheshwaram2026@gmail.com` as the official hotel email. Exclude the historical form address from public pages, contact components, metadata, and structured data.
- Do not invent travel distances or landmarks.

### 6.8 Destination and local guide
- Use verified public facts and reliable sources.
- Verify distances and travel estimates before publishing.
- Do not imply hotel partnerships or transport services without confirmation.
- Railway station pickup/drop and its terms are **Pending Client Confirmation**. Omit this service from the public guide.

### 6.9 FAQ and policies
- Use the confirmed check-in time of **12:00 PM (noon)** and check-out time of **11:00 AM**.
- Other policy wording is **Pending Client Confirmation**.
- Do not invent cancellation, refund, child, pet, visitor, couple, smoking, alcohol, local-ID or advance-payment rules.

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
- Enable form delivery only after Nikosta approves the recipient and test destination. The public email and WhatsApp actions are independently approved contact channels.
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
- Use verified facts and approved contact channels in metadata and structured data. Keep English and Hindi pages consistent.
- No guaranteed ranking/traffic claims.

### Security and privacy
- No secrets in repository or frontend code.
- Validate and safely handle enquiry form input.
- Do not collect unnecessary personal data.
- No production credentials or real guest data in development.

## 9. Acceptance criteria
- Implement the approved release pages and sections. Nikosta decides whether an optional feature with missing inputs is omitted or required for release. Omitted features leave no broken links or public placeholders.
- Responsive behaviour is verified across representative screen sizes.
- English and Hindi content/navigation work as approved.
- All public hotel facts are client-confirmed and approved.
- No unverified checkbox items, policies, room features or testimonials are presented as facts.
- Verify that published WhatsApp and email links use the approved destinations. Where calling is included, use a separately confirmed calling number. Check that the historical form email is absent from all public surfaces.
- If enquiry form delivery is enabled, verify validation, feedback, and routing with synthetic submissions to an approved test destination.
- If included, check that the directions link and any map embed resolve to the owner-confirmed pin. Publish gallery photos, reviews, and additional policies only when their respective inputs are approved.
- Run applicable accessibility, performance, SEO, security, and content checks. Report outcomes and any blocked checks.
- Nikosta reviews and approves before release.

## 10. Open items
Use the [facts register](confirmed-hotel-facts.md) and [discovery follow-ups](client-discovery-summary.md#12-priority-client-follow-up-list) to track **Pending Client Confirmation** items. Early design can proceed with internal placeholders. Resolve only the inputs needed for each approved feature before enabling it.
