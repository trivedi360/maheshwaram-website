# Hotel Maheshwaram Palace Website — Requirements

## 1. Project overview
Develop a premium, responsive website for **Hotel Maheshwaram Palace**, located at Janki Asthan, Riga Road, near Tampo Stand, Sitamarhi, Bihar 843302. The address is client-provided and must be verified against an exact Google Maps pin before publication.

The website should introduce the property, present only verified accommodation and facilities, and help visitors send enquiries.

Read `client-discovery-summary.md` and `confirmed-hotel-facts.md` before writing or implementing hotel-specific content.

## 2. Scope and commercial boundary
**Phase 1 is website development only.** The client discovery form collects information about wider digital setup, but it does not automatically add those services to the contracted scope.

Phase 1 website work:
- Website planning, UI and implementation.
- Responsive English/Hindi website experience.
- Approved hotel information and accommodation presentation.
- Facilities/services pages using verified details.
- Weddings/events and meetings/conferences enquiry content only where the client confirms these offerings.
- Gallery using authentic, approved property photographs.
- Guest reviews section only when genuine content and permission are available.
- Location/map using a verified pin.
- Contact/enquiry forms and approved phone/WhatsApp/email links.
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
- Production hosting, DevOps and deployment by AI agents.

Nikosta service fee in the project brief: ₹18,000. Third-party expenses (domain, hosting, email subscriptions and other external charges) are separate and require client approval. The signed agreement is the controlling commercial document.

## 3. Source of truth and accuracy
- Latest client response currently records 4 rooms, 5 flats, and floors G + 3. These figures supersede older notes that said 8 rooms and 2 flats, but must be reconfirmed before public publication.
- The form does not confirm that the flats are 2 BHK or fully furnished.
- The capacity entry "8" is ambiguous and must not be interpreted as occupancy.
- Do not infer checkbox selections from the plain-text form export.
- Do not invent room categories, bed types, bathroom types, AC, Wi-Fi, amenities, prices, policies, menu/cuisine, hours, event capacity, equipment, reviews, ratings, contact permissions, or local distances.
- Do not use prior unverified notes as proof of current facilities. Obtain client confirmation.
- No placeholder, assumption, or internal pending note may appear as a real public fact.

## 4. Intended audiences
- People searching for accommodation in Sitamarhi.
- Families and individual travellers.
- Guests considering rooms or flats.
- People enquiring about events, if the property confirms event services.
- Organisations enquiring about meetings/conferences, if confirmed.
- Visitors looking for verified location and contact information.

## 5. Website information architecture
The planned sections are:
1. Home
2. Stay / Accommodation
3. Facilities & Amenities
4. Weddings & Events (only if confirmed)
5. Meetings & Conferences (only if confirmed)
6. About
7. Destination & Local Guide
8. Gallery
9. Guest Reviews (only with approved genuine content)
10. Location / Contact
11. FAQ (only answers supported by confirmed policies)
12. Footer

See `website-structure.md` for page-level detail.

## 6. Functional requirements

### 6.1 Home
- Clear introduction using approved property name and positioning.
- Attractive hero with authentic approved property imagery.
- Primary enquiry CTA.
- Previews of verified accommodation and confirmed facilities.
- Event/conference highlights only if confirmed.
- Gallery and location previews.
- No fabricated awards, review ratings, occupancy claims, discounts or superlatives.

### 6.2 Accommodation
- Current working figures: 4 rooms and 5 flats, pending client confirmation before publication.
- Create categories only after room/flat types and names are supplied.
- Display only confirmed occupancy, bed/bath type, AC, Wi-Fi, amenities, pricing and photographs.
- Provide an enquiry action; do not imply live availability or instant booking.
- Do not describe flats as 2 BHK or fully furnished without confirmation.

### 6.3 Facilities and services
- Show only facilities that the client explicitly confirms are currently available.
- For chargeable services, show charges/conditions only after approval.
- Do not display checkbox options as available services merely because they appear in the form.

### 6.4 Events and conferences
- Include these sections only after the client confirms the property offers them.
- Use enquiry CTAs.
- Do not claim event types, capacity, equipment, screen size, seating, catering, or availability without evidence.

### 6.5 Gallery
- Use actual property photographs supplied/approved by the client.
- Optimise image sizes and formats.
- Do not represent stock photos or AI-generated images as actual rooms/property.

### 6.6 Reviews and feedback
- Display genuine testimonials only after the client approves exact content and use.
- External review links require a verified URL.
- Do not invent ratings, review counts, guest identities or feedback.

### 6.7 Location and contact
- Use the client-provided address only after spelling verification.
- Embed a map only after receiving the exact map pin.
- Display phone, WhatsApp and email only after confirming which details are approved for public use.
- Do not invent travel distances or landmarks.

### 6.8 Destination and local guide
- Use verified public facts and reliable sources.
- Verify distances and travel estimates before publishing.
- Do not imply hotel partnerships or transport services without confirmation.

### 6.9 FAQ and policies
- Answer only using client-approved policy wording.
- Check-in entered as 12:00 AM is ambiguous; clarify whether midnight or noon.
- Check-out entered as 11:00 AM requires final confirmation.
- Do not invent cancellation, refund, child, pet, visitor, couple, smoking, alcohol, local-ID or advance-payment rules.

## 7. Enquiry form
Potential fields, subject to owner approval:
- Guest name
- Contact number
- Email (optional)
- Enquiry type (room/flat/event/other, where relevant)
- Check-in and check-out dates, where relevant
- Number of guests (do not imply a maximum before capacity is confirmed)
- Preferred accommodation
- Message

Requirements:
- Validate inputs and provide accessible labels.
- Show clear success/error feedback.
- Protect against spam.
- Route enquiries only to an owner-approved destination.
- Do not claim a reservation is confirmed when an enquiry is submitted.
- Collect only necessary personal information and handle it responsibly.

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
- Structured data only for verified facts.
- No guaranteed ranking/traffic claims.

### Security and privacy
- No secrets in repository or frontend code.
- Validate and safely handle enquiry form input.
- Do not collect unnecessary personal data.
- No production credentials or real guest data in development.

## 9. Acceptance criteria
- Approved pages and sections are implemented.
- Responsive behaviour is verified across representative screen sizes.
- English and Hindi content/navigation work as approved.
- All public hotel facts are client-confirmed and approved.
- No unverified checkbox items, policies, room features or testimonials are presented as facts.
- Contact links and forms use approved destinations and work correctly.
- Map uses the verified pin.
- Accessibility, performance and technical SEO checks are run and reported.
- Owner reviews and approves before release.

## 10. Open items
Track all missing and ambiguous client information in `client-discovery-summary.md` and `confirmed-hotel-facts.md`. Do not block early design work on facts that can safely remain placeholders internally, but do not publish them.
