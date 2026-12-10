# Hotel Maheshwaram Palace — Animation Guidelines

Use these guidelines when designing or reviewing motion for the hotel website. They complement the [design guidelines](design-guidelines.md) and [website requirements](requirements.md). The motion patterns and token names below are for future implementation.

## 1. Animation philosophy and visual direction

Give the Rose & Burgundy design the pace of an editorial photo feature. Let the arched crops and authentic hotel photography carry the cinematic effect. Use a slight settling motion on a feature image, a short underline transition in navigation, and immediate feedback on enquiry actions. Cormorant Garamond headlines and DM Sans text should be readable from first paint.

Use motion to guide attention, confirm an action, or clarify a change of state. Give each moment one focal point and leave enough stillness between effects for visitors to read and browse at their own pace.

## 2. Global animation principles

- Start with visible server-rendered content and usable links. Treat motion as an enhancement that can disappear independently of the layout or functionality.
- Use CSS transitions for hover, active and open states. Use a CSS keyframe for a single entrance. Use Intersection Observer only where a viewport trigger adds value.
- Keep shared duration, easing and distance values in CSS custom properties alongside the design tokens in `globals.css`. Use shared component classes for recurring behaviors and CSS Modules for section-specific compositions. Keep the existing Tailwind breakpoints and media queries.
- Keep Server Components as the default. If scroll observation is needed, use a small client controller for explicitly marked targets. Preserve server rendering for headings, content, images and links.
- Use the browser's built-in features for the patterns in this guide. Consider an animation dependency only for an approved interaction with a clear need and a measured benefit.

## 3. Hero entrance and image reveal

Show the hotel name, headline, introduction, WhatsApp CTA and accommodation link from first paint in their normal layout. The hero photograph uses the existing responsive arch and loading priority. Let the photograph paint as soon as it is available.

For the initial entrance, use a short settle of the decorative frame or, if it can start cleanly without waiting for a download or hydration, an inner image scale from about `1.02` to `1`. Keep any image transform within the existing crop. Use one effect with zero start delay. Leave the headline and actions still. Skip the entrance when it would start late, compete with a return visit's restored scroll position, or overlap with an optional route effect.

## 4. Scroll-triggered section reveals

Use one entrance per selected group, such as the accommodation imagery, kitchen feature or a gallery row. A slight lift of a photo or ornament is sufficient. Keep section headings, body copy and links in their natural positions with full visibility. Dark enquiry panels and practical information such as check-in and checkout times read best without an entrance.

- Begin with all targets readable. Add the animation class only when an eligible target reaches the viewport. Never use a pre-reveal class that leaves a target hidden while waiting for JavaScript.
- Share an Intersection Observer across targets that use the same settings. Start with a bottom margin of about `48px` outside the viewport and a threshold near `0`, then tune by checking early and fast scroll. Unobserve each target after its first entrance and disconnect when its page is removed.
- Skip animation for content already in view when the observer starts, for fragment or history destinations that are already visible, and for a group the user has reached by keyboard. Leave content in its resting state after the effect. If scripting, observation or the animation fails, the original visible state serves as the fallback. [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)

## 5. Property photograph reveals and hover

Keep each `PropertyPhoto` frame stable. Retain its aspect ratio, arch, `object-position`, responsive image sizes and alt text. Any zoom or small translation belongs on the image inside the frame. Maintain the important part of the photograph in the crop at every breakpoint and leave captions still.

The home gallery preview currently uses a `280ms` transform to `scale(1.035)`. Use that as the upper zoom limit for a restrained pointer effect. Apply it where hover is supported and the pointer is fine. A static photo stays out of the tab order. For an interactive photo, show a visible focus indicator on its actual link or button and make the same action available on touch.

## 6. Navigation and mobile menu

- **Desktop.** Keep the current-page underline visible at rest through `aria-current="page"`. The existing short underline movement on hover can use the navigation duration. Avoid movement of the navigation labels, logo or hit areas. Draw the keyboard focus indicator as soon as focus arrives.
- **Mobile.** Preserve the existing disclosure semantics and its `hidden`, `aria-expanded` and `aria-controls` states. If desired, use one short opening keyframe on the panel's decorative surface or a small toggle icon transition. Keep menu items visible and operable as soon as the panel opens. Close the disclosure immediately so concealed links leave the tab order and accessibility tree.
- Keep Escape and focus restoration, Tab and Shift+Tab, outside-pointer dismissal, and closure on navigation or focus leaving the disclosure. Preserve the focus destination when the user tabs out. Let repeated toggles interrupt the visual effect immediately. Keep route changes and focus updates independent of animation completion.

## 7. Buttons, links and WhatsApp enquiries

Use the existing `button-primary`, `button-outline` and `text-link` conventions. Transition the colour, background, border or underline where useful. A fine-pointer arrow can move up to `2px` within its reserved space. Give touch and keyboard users an immediate active or focus cue. Keep text and focus rings legible throughout the transition.

Keep the WhatsApp CTA a normal link to the approved destination. Activate it on the normal click, tap or keyboard event. Use the existing shared component and a consistent interaction across the hero, header, closing enquiry section and contact surfaces. Keep hit areas stable during every state change.

## 8. Footer and location

- **Footer.** Keep the wordmark, navigation and contact details visible on arrival. Use a short underline or colour change on individual links with immediate keyboard focus. Keep the burgundy surface still.
- **Location.** Keep the location text and directions action visible. A short, one-time motion on the decorative marker or border of the home preview is sufficient. Keep the Location page map frame stable and allow the embedded map to handle its own interactions. Directions must remain usable during slow or failed map loading.

## 9. Page transitions in the Next.js App Router

Use normal Next.js `Link` navigation as the baseline. Keep the shared header and footer in the root layout and render the destination as soon as the router can show it. If a route needs motion, apply a short entrance to one decorative element after the destination renders, keeping the layout, headline and controls visible. Leave scroll restoration, fragment links, browser Back and Forward, and the skip link to their normal behavior. [Next.js linking and navigation](https://nextjs.org/docs/app/getting-started/linking-and-navigating)

Consider React and browser View Transitions only for a later interaction that needs visual continuity, such as an approved photo detail view. Check the installed App Router integration and target browsers at that time. Keep it optional with normal navigation as the fallback. Preserve reduced-motion behavior and exclude third-party embeds from animated captures.

## 10. Mobile motion

- Use the same visual language with shorter movement and lighter treatment. Use up to `8px` of movement on decorative reveals versus up to `12px` on larger layouts. If the viewport is narrow or the composition is dense, keep the group still.
- Keep the hero and mobile menu ready for immediate touch. Use active styling for touch feedback and reserve image zoom and arrow shifts for fine pointers with hover.
- Keep vertical movement within the section and preserve existing photo crops. Avoid sideways motion that extends beyond the viewport. Recheck compact screens, orientation changes and the menu when its content needs scrolling.

## 11. Duration, delay, easing and movement standards

Use these CSS variable names and values as the starting points for future implementation. Existing CSS uses `160ms` for control changes, `180ms` for the desktop underline and `280ms` for gallery zoom.

| Token | Default | Use |
|---|---:|---|
| `--motion-duration-control` | `160ms` | Button, link and toggle feedback |
| `--motion-duration-nav` | `180ms` | Desktop underline and optional mobile menu opening |
| `--motion-duration-photo` | `280ms` | Fine-pointer image zoom |
| `--motion-duration-reveal` | `360ms` | Decorative entrance, with `280ms` on mobile if needed |
| `--motion-duration-route` | `200ms` | Optional decorative entrance in the destination |
| `--motion-delay-step` | `40ms` | Optional spacing between adjacent decorative accents |
| `--motion-ease-standard` | `ease` | State changes that can reverse |
| `--motion-ease-enter` | `cubic-bezier(0.22, 1, 0.36, 1)` | Entrances that settle smoothly |
| `--motion-distance-small` | `8px` | Decorative movement on mobile |
| `--motion-distance-standard` | `12px` | Maximum decorative movement on larger layouts |

Start with zero delay. Use at most two delay steps, or `80ms` total, when adjacent decorative accents benefit from a small separation. Keep the hero and controls free of delays. Keep icon travel at or below `2px` and photo zoom at or below `1.035`. Focus, reduced-motion states and menu closure use immediate changes.

## 12. Accessibility, keyboard and reduced motion

Use `@media (prefers-reduced-motion: no-preference)` for optional movement. Under `reduce`, use the fully visible resting state and immediate control changes. Skip entrances, translation, zoom, stagger and route transitions. If JavaScript observes motion preferences, stop pending effects when the preference changes. [MDN reduced-motion reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion)

- Preserve semantic DOM order, `:focus-visible`, accessible names, image alt text and skip navigation. Focus indicators must remain visible outside clipped image frames and on pink and burgundy surfaces.
- Keep essential cues such as the active underline, expanded menu state and link labels present without motion. Animate decorative surfaces independently of any focusable area. Never wait for an animation event before activating an action or moving focus.
- Keep page content visible with JavaScript disabled, with an unavailable observer or with animation rules disabled. Preserve normal links and the existing disclosure behavior when scripts are available. Animation itself should add no new keyboard or screen-reader requirements.

## 13. Performance and loading

- Animate only the properties needed. Prefer transforms and opacity on small visual layers. Use short colour or border transitions on controls. Leave layout dimensions, grid tracks, masks, heavy filters and shadows static.
- Reserve space for the hero, property photography, logo and map. Preserve existing `next/image` sizes, priority for the hero, and lazy loading for offscreen photos. Keep font rendering and image loading independent of animation timing.
- Use one-shot observation and CSS state changes rather than frame-by-frame JavaScript. Avoid persistent `will-change`, continuous scroll handlers and simultaneous effects across a large area. Verify layer and paint costs in the browser when profiling a new effect.
- Compare the before and after production build under comparable load conditions. Motion should add no layout shift or horizontal overflow and should preserve loading and input responsiveness. Remove an effect if it causes a reproducible regression.

## 14. Animation patterns to avoid

- Long introductions, splash screens, delayed text reveals and full-page exit gates.
- Parallax, scroll hijacking, forced smooth scrolling and effects that replay each time a section crosses the viewport.
- Bounce, elastic easing, spinning or pulsing controls, looping decorative motion and flashes.
- Letter-by-letter headings, long card staggers, large zooms, sideways section slides and moving contact links.
- Animated photo crops, layout reflow, large blurred layers, autoplay media used for decoration and effects that make scrolling or map controls harder to use.

## 15. Testing and acceptance criteria

Use a production build to verify future motion changes on the affected pages and any shared controls. Compare motion-enabled and reduced-motion behavior.

| Check | Pass condition |
|---|---|
| Initial paint and fallback | With a slow connection, blocked motion scripts or JavaScript disabled, content remains readable and normal links remain usable. Hero text and CTAs appear without waiting for the image or an effect. |
| Visual pacing | Entrances run once and within the agreed durations. The main subject stays in view. Fast scroll, deep links and returning through browser history leave content visible and stable. |
| Layout and devices | Inspect `320`, `390`, `768`, `1024` and `1440px`. Verify both pointer and touch input, stable crops and controls, no clipped focus, and no horizontal scrolling. |
| Keyboard and navigation | Verify skip link, Tab and Shift+Tab, Escape and focus return, outside dismissal, current-page indication and repeated menu toggles. Open internal routes and try Back, Forward and a fragment link. |
| Preferences and contrast | Enable reduced motion before loading and change it while the page is open. Verify that content remains visible and that focus, hover and active states stay legible on the relevant palette surfaces. |
| Live actions | Check that WhatsApp, directions and contact links can be activated immediately. Test slow map loading and confirm the directions link remains available. |
| Performance | On a throttled mobile run, check for animation-related layout shifts, long tasks, repeated painting and slower image rendering or input response compared with the baseline. Record the test conditions and any reproducible regression. |

Cover Chromium, Safari and Firefox where available. Include a touch-device check when reviewing photo hover and the mobile disclosure. Record the routes, viewport sizes, browser coverage and any checks that could not be run in the implementation handoff.
