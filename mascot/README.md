# Woku, the Space Works mascot

Woku is the **workshop goblin**: small, cream, permanently unimpressed, in a lime hard hat one size too big and a
dark green cape with the white Space Works box printed on it. He lives behind the storeroom shelves and knows where
every tool is. He looks grumpy. He helps anyway.

He replaced Patch, the painted wolf, in v2.8.0 (decision [DS-17](../docs/decisions.md#ds-17--woku-the-workshop-goblin-replaces-patch)).

![Woku](woku.webp)

## Who he is

| | |
|---|---|
| **Job** | Says the small human things: welcome, thank you for bringing it back, that page is not here. |
| **Wants** | Every tool back on its hook. |
| **Flaw** | Sighs before he helps. |
| **Speaks** | Short and dry, never mean: "You brought it back. Good." |
| **Never** | Blames a person, blocks a task, or shows up where someone is trying to work fast. |

## The files

Everything is drawn from one 3D model. Every picture is a PNG (lossless) and a WebP (for product UI), with a
transparent background, and every picture has a twin in `dark/` with a thin cream border for dark surfaces.

| Folder | What is in it |
|---|---|
| `woku`, `icon` | The hero (2048 px) and the head-and-shoulders crop for avatars and small sizes |
| `views/` | Front, three-quarter, side and back |
| `expressions/` | Eight faces: grumpy (his normal one), happy, sly, shock, angry, sad, sleep, side |
| `poses/` | Twelve poses, each named after the moment it is for. Each also has a 512 px `<name>-512.webp` still for product UI |
| `loops/` | Fourteen animations as animated WebP (512 px) and GIF (256 px): all eight expressions, plus wave, jump, lost, thinking, napping and delivery |
| `walk/` | Walking right and left: the eight-frame sprite sheet (256 × 176 a frame) and an animated WebP and GIF |
| `dark/` | All of the above for dark surfaces, under the same names |
| `3d/blend/` | Editable Blender files: the neutral figure, every expression, every pose and the walk |
| `3d/glb/` | The same as `.glb` for the web, AR and other 3D tools |
| `3d/` | The scripts that build him, the logo print and the QR label |

### Which pose for which moment

| Pose | Use it for | Moves |
|---|---|---|
| `welcome` | First visit, sign-up, onboarding | `wave` |
| `returned` | A tool came back on time | `jump` |
| `new-stock` | Items added, a delivery, a new tool | `delivery` |
| `your-tool` | A loan is ready to collect | |
| `scan` | How to scan a label. The QR code is real and opens spaceworkslabs.tech | |
| `no-access` | A role or an induction is needed first | |
| `this-way` | A hint or the next step | |
| `lost-page` | 404 and "nothing matches" | `lost` |
| `thinking` | A long wait with nothing to show yet | `thinking` |
| `nothing-here` | Empty states | `napping` |
| `something-broke` | An error that is our fault | |
| `overdue` | **Not for product screens** (DS-20, 1 January 2027): bared teeth, steam and a pointing finger read as blame. Never about something a person did or owes | |

### Which file

- **Product UI, web, chat:** the WebP. On a dark surface, the same path under `dark/`. Pick the file by theme so only one downloads.
- **Email and chat tools that can't play an animated WebP:** the GIF. It has 256 colours and hard edges.
- **Print, merch and big screens:** render the size you need from `3d/` (below); don't scale the PNG up.
- **3D, AR, video:** `3d/glb/` or `3d/blend/`.

```html
<img src="design/mascot/poses/nothing-here.webp" width="256" height="256" alt="Woku asleep on the floor">
```

The 3D expression files, the walk and six of the poses hold their movement as keyframes. Blinks, tears, steam and
the floating z's are drawn picture by picture, so they are only in `loops/`. The `.glb` files use Draco mesh
compression, which three.js, Babylon.js, `<model-viewer>` and Blender can all read.

## Anatomy

The head and helmet are half of his height, and wider than his body.

| Part | What it is | Colour |
|---|---|---|
| **Helmet** | A real hard hat with ribs and strap clips, always too big. The signature shape | Lime `#9ACB3E` |
| **Skin** | Wide, soft, squared-off head with long ears | Cream `#F8DAAC` |
| **Eyes** | Black, half shut under a straight lid, with a low orange glow | `#050606`, glow from Workshop Orange |
| **Mouth** | One small ink line. No fangs. Teeth only when he grits them in `angry` | `#17100C` |
| **Cape** | Short hooded cape, zigzag hem | Dark green `#0D554B` |
| **Print** | The white Space Works box on the cape, on his left | White |
| **Under the helmet** | One curly hair. Only `shock` shows it | |

These colours belong to the artwork. Don't use the lime, cream or green as UI colours; those come from `tokens/`.

## Using Woku

- He is the friendly face; **the box symbol is still the logo**. The box printed on his cape is part of the drawing.
  It never replaces the logo, and Woku never stands inside or beside the box symbol as a combined mark.
- He is the **one bold moment** of a layout: one Woku per screen.
- **Never in staff chrome**, kiosk, scanner, checkout or payment screens, and no loops beside work or on shared screens.
- With reduced motion on, show the still from `poses/` or `expressions/`, not the loop or a walk frame. The 404 pet shows `poses/lost-page-512.webp`.
- Give him a quarter of his height as clear space on every side.
- He is decoration beside real words. The words must make sense without him.

> **Current rule (v3.0.0, 2027-01-01, [DS-20](../docs/decisions.md#ds-20--woku-never-blames-his-words-are-beside-him-and-long-motion-can-stop)):**
> - The `overdue` pose and the `angry` expression and loop are **not for product screens**. No picture of Woku is used
>   about something a person did or owes.
> - A pose that carries a message (`your-tool`, `no-access`, `lost-page` and the like) stands only beside words that say
>   the same.
> - An animation that runs longer than five seconds can be paused by the person, or stops by itself.

**Keep him intact:** don't recolour, stretch, crop through the face, add shadows, glows or outlines, or redraw him.
**Don't mirror him:** the print would read backwards; use `walk/woku-walk-left`. The cream border in `dark/` is the
one approved outline. Don't make him scary, and don't point `angry` at a person who did nothing wrong.

## On dark surfaces

His cape and boots are dark green and would sink into Deep Ink, so every file in `dark/` has a **Warm Cream
(`#FFF4E8`) die-cut border**, 4 px per 256 px of picture. The art inside is untouched and the canvas is the same,
so a dark file drops in for its light twin.

## Building him

He is code: [`3d/build.py`](3d/build.py) makes the model, [`3d/jobs.py`](3d/jobs.py) lists every picture and
movement, [`3d/pace.json`](3d/pace.json) holds the timing. Needs Blender 5 (built with 5.3.1).

```bash
cd mascot/3d
blender -b -P render.py -- all
cd ../../site
node scripts/export-mascot.mjs
```

The first command draws every picture into a temporary folder and rewrites `3d/blend/` and `3d/glb/`; the second
turns the pictures into the files above, light and dark. One picture at any size:

```bash
blender -b -P build.py -- poster.png 6000 64 hero sly wrench
```

To add a pose, add its arms to `POSES` in `build.py` and a line to `STILLS` in `jobs.py`. Render one thing at a time:
two Blenders sharing one graphics card have written damaged pictures.
