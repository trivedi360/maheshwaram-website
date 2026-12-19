
# Hotel Maheshwaram Palace — Asset Register

## Brand Assets

| Asset | Status | Location |
|---|---|---|
| MP HOTEL artwork | Owner-confirmed. Select the website variants. | Keep originals in the ignored `brand/logo-original/` directory. |
| Black horizontal web logo | Selected for the ivory header. The transparent PNG preserves the supplied artwork. | `website-code/public/assets/logo/mp-hotel-horizontal.png`, extracted from `03_black_horizontal_logo.svg`. |
| Other logo and icon uses | Pending selection and review for the intended placements. | Keep working exports in `brand/logo-approved/`. |

## Property Photography

| Category | Status |
|---|---|
| Exterior | Source files received. Publication approval pending. |
| Rooms | Source files received. Publication approval pending. |
| Flats | Web-ready living-room copies supplied for the homepage and Stay. Release approval to be recorded. |
| Facilities | Source files received. Subject and publication approval pending. |
| Meeting space | Source files received. Subject and publication approval pending. |
| Videos | Pending receipt and approval if used. |

`website-code/public/assets/` contains supplied web-ready photos and logo exports. The `videos/` directory is empty. The selected photos are in local review and the Gallery route remains unpublished. Record client approval for release before deployment.

| Public path | Current placement |
|---|---|
| `/assets/images/living-room/08_Living_Room_Wide_Angle.webp` | Homepage hero |
| `/assets/images/rooms/04_Luxury_Bedroom_02.webp` | Homepage rooms preview and Stay |
| `/assets/images/living-room/02_Living_Room_Main.webp` | Homepage flats preview and Stay |
| `/assets/images/kitchen/06_Modern_Kitchen.webp` | Homepage facilities preview and Facilities |
| `/assets/images/rooms/03_Living_Room_TV_Area.webp` | Homepage photo preview |
| `/assets/images/rooms/01_Luxury_Bedroom_01.webp` | Homepage photo preview |
| `/assets/images/rooms/05_Luxury_Bedroom_03.webp` | Homepage photo preview |

Keep the uncropped exterior photo out of the production asset set until the visible vehicle plate has been addressed. The copy of `02_Living_Room_Main.webp` in `images/rooms/` is a duplicate without a website placement.

## Asset Management Rules

1. Never modify original client files.
2. Keep original logos, photographs, videos, and private working copies outside Git in the ignored asset directories.
3. Optimise separate copies for the required placements and obtain client approval for publication. Receipt alone does not clear a photo for use.
4. Place only approved web-ready copies in `website-code/public/assets/`. Record their public paths, intended placements, and approval status in this register before handover.
