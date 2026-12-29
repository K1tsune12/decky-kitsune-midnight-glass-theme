# Kitsune Midnight Glass

A [CSS Loader](https://github.com/DeckThemes/SDH-CssLoader) theme for the Steam Deck
(Game Mode / Big Picture) that turns the UI black while **keeping Steam's blur and
transparency**. It also bundles a cleaner game page, so you don't need several
separate gameview themes.

![Game page](images/gameview.png)

![Quick Access over a running game](images/quick-access-ingame.png)
*Quick Access over a running game, with the purple accent and the game blurred behind it by the Midnight Glass Overlay plugin.*

## Features

- **Black UI, still glassy**: menus, Quick Access, Steam menu, context menus,
  library, settings, downloads and notifications go black (or any color you pick),
  with an adjustable opacity so the blur behind them can still show through.
- **Accent color**: replace Steam's blue (focus bars, progress bars, toggles,
  sliders, primary buttons) with purple, pink, gold... or any color.
- **In-game overlay**: the Steam menu, Quick Access, top bar and footer stay
  translucent over a running game instead of turning solid black, with dark
  translucent selections, readable text and no blue-gray shadows.
- **Dialogs and chat**: confirmation/warning dialogs and the chat window get
  their own opacity, with a black border.
- **Text shadow** to keep menus readable over bright games.
- **Darker game page**: the area below the play bar (friends, activity, news)
  gets a black base with the game artwork faintly showing behind it, and the
  blue-gray cards become neutral.
- **Play bar + HowLongToBeat as one panel**: Transparent, Blur, Gradient,
  Gradient + Blur or Clear, with shared opacity and tint.
- **Game logo control**: keep the logo above the HLTB bar, lift it, resize it.
- **Clean Gameview layout** with hero alignment, zoom and blur options built in.
- **Plugin touches**: adjustable opacity for the "players online" badge
  (PlayCount) and border style for the ProtonDB Badges indicator.
- Fixes a Clean Gameview issue where dragging the page by its background
  scrolled past the tabs and left the content cut off.

## Install

1. Download `Kitsune-Midnight-Glass-vX.Y.zip` (or `.rar`) from the
   [latest release](https://github.com/K1tsune12/decky-kitsune-midnight-glass-theme/releases/latest).
2. In Desktop Mode, extract it into `~/homebrew/themes/`, so you end up with
   `~/homebrew/themes/Kitsune Midnight Glass/theme.json`.
3. Back in Game Mode, open CSS Loader, refresh the theme list and enable
   **Kitsune Midnight Glass**.

For a real blur of the game behind the Steam menus, pair it with the
[**Midnight Glass Overlay**](https://github.com/K1tsune12/decky-midnight-glass-overlay)
Decky plugin, which also lets you change these options and save presets from
the Quick Access Menu.

Disable **Clean Gameview**, **Clean Gameview - Custom Zoom & Blur**,
**Blur Gameview Background** and **Obsidian** while using this theme, since it
already includes what they do.

## Options

| Option | What it does |
|---|---|
| Main Color | Base color of the UI (Black by default, presets or a custom color) |
| Accent Color | Replaces Steam's blue accent (Purple by default, presets or a custom color) |
| Menu Opacity | Opacity of menus, Quick Access and popups (100% = solid) |
| Dialog Opacity | Opacity of confirmation and warning dialogs |
| Chat Opacity | Opacity of the chat window |
| Selection Opacity | Darkness of the selected item in the Steam menu, Quick Access and chat |
| Notification Opacity | Opacity of notification toasts |
| Notification Color | Background color of notification toasts (Main Color, presets or a custom color) |
| Overlay Glass | Translucent Steam menu and Quick Access over games: dark selections, readable text, no solid grays |
| In-Game Menu Style | Theme look for the Steam menu while a game is running |
| In-Game Dim | Dim behind menus while a game is running, up to 80% (Steam keeps the original glass) |
| In-Game Dim Color | Color of that dim: black, the main color, the accent color, a dark red, orange, green, blue, indigo or violet, or a custom color |
| In-Game Bars Follow Menus | Top bar and footer use the menu color and opacity while a game is running |
| Text Shadow | Soft shadow behind text, for bright games |
| Gameview Darkness | How dark the game page is below the play bar (Original keeps Steam's look) |
| Home Background Zoom | Slow zoom on the home background: Steam (default) or Off (still background) |
| Online Badge Opacity | Background opacity of the PlayCount "online" badge |
| Bars Color | One color for the whole set of bars on the game page: the play bar, the HLTB bar and the footer. Steam's tint (default), the theme's main color, black, the accent color, a dark red, orange, green, blue, indigo or violet, or a custom color. Each bar's own tint follows it unless you set that bar on its own. A color also paints HLTB's default bar, which otherwise keeps HLTB's own look |
| Play Bar Style | Transparent, Blur, Gradient, Gradient + Blur or Clear, for the play bar and HLTB bar |
| Play Bar Opacity | Strength of the play bar / HLTB background |
| Play Bar Blur Strength | How strong the Blur styles blur the art behind the bar: 4, 8 (default), 16 or 24 px |
| Play Bar Blur Edge | Hard (default): the blur starts at the top of the bar. Fade: the blur and the tint fade in above the bar, with no straight line across the art |
| Play Bar Tint | Same as All Bars (default, follows Bars Color), or its own color from the same list |
| Footer Style | The button hints bar at the bottom (STEAM Menu, Select, Back): Steam (default, unchanged), Blur, Gradient, Gradient + Blur or Clear. While the STEAM or Quick Access menu is open it darkens like the top bar. Applies outside games; turn off other footer themes (such as DellyFooter) so they don't mix |
| Footer Opacity | Strength of the footer background. Same as Play bar by default |
| Footer Blur Strength | 4, 8, 16 or 24 px. Same as Play bar by default |
| Footer Blur Edge | Hard (default) or Fade: the blur and the tint fade in above the footer, so content blurs bit by bit as it scrolls under it. Not on the game page, where the footer joins the Play bar instead |
| Footer Tint | Same as Play bar (default, so it also follows Bars Color), or its own color from the same list |
| Hero Behind Footer | Continues the hero image behind the footer, so a blurred footer shows the art like the Play bar. The image gets a little taller, so it is framed slightly differently |
| Connect Hero with Body | Ends the hero image at the play bar, where Steam's blurred background of the page takes over |
| Hero Alignment | Zoom-Center, Zoom-Left, Zoom-Right, Contain, Stretch or Custom Zoom & Blur |
| Official / Custom Hero Zoom | Zoom for official and custom artwork (Custom Zoom & Blur mode) |
| Zoom Fill Blur | Blur of the fill behind the zoomed image (Custom Zoom & Blur mode) |
| Hero Blur / Hero Brightness | Blur and brightness of the hero image |
| Show Steam Cloud | Shows the cloud sync status icon in the play bar |
| Ignore Footer | Lets the hero use the full screen height |
| Lock Logo | Keeps the logo at a fixed position and size |
| Logo Above HLTB | Moves the logo above the HowLongToBeat bar when it is shown |
| Logo Lift / Logo Size | Moves the logo up and resizes it |
| ProtonDB Badge Border | Default, Match Tier, White or None |
| Hide ProtonDB Analysis Button | Hides the analysis button next to the game page badge (ProtonDB Badges 1.4.0 needs that button enabled for the library cover icons) |
| Disable Glow | Removes the glow behind focused games |

## Updating after a Steam update

Some generated parts (accent color, overlay glass) follow Steam's current class
names. If they stop applying after a big Steam update, see [tools/README.md](tools/README.md).

## Credits

This theme builds on the work of:

- [Obsidian](https://deckthemes.com) by EMERALD0874: black UI
- Clean Gameview by SuchMeme: game page layout
- Clean Gameview - Custom Zoom & Blur by Cegrosa: hero zoom and blur fill
- Blur Gameview Background by gaker19: hero blur and brightness
