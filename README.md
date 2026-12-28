# FConsole
A collection of useful debug tools for speeding up development process of [Pixi.js](https://github.com/pixijs/pixi.js) based applications. Written in [TypeScript](https://github.com/Microsoft/TypeScript).

*Inspired by [Flash-Console](https://github.com/junkbyte/flash-console).*

> Use with Google Chrome for better experience and debug functionality.

# Demo
### **[Demo](https://flashist.github.io/fexamples/) | [Demo Source](https://github.com/flashist/fexamples)**

# Feedback
- Slack Channel: https://flashist.slack.com/messages/fconsole/
- Skype: flashist-ru
- Email: ruFlashist@gmail.com

# Features

## Display List Inspector

### Hierarchy
![Display List Inspector - Hierarchy](https://github.com/flashist/flashist.github.io/blob/master/fexamples/images/demo/display-list-inspector_hierarchy.gif?raw=true)

#### How to:
1. Open the console by inputting a password (default is **`**). In the [demo](https://flashist.github.io/fexamples/) the console is shown from the beginning.
2. Click on the **DL** button.
3. Move cursor over some visual elements.

### Properties Editing
![Display List Inspector - Editing](https://github.com/flashist/flashist.github.io/blob/master/fexamples/images/demo/display-list-inspector_editing.gif?raw=true)

#### How to:
1. Assing a capture key to the Display List popup (click to the **Capture key** button and press a key).
2. Move cursor over some visual elements.
3. Press the assinged key (see #1).
4. Open Developer Tools Console in browser (Google Chrome Win: F12 or Ctrl + Shift + I, MacOS: CMD + Alt + I).
5. Check the display list hierarchy in the console.
6. Expand an object and change it's properties
7. (Optional, Google Chrome) Store an object as a Global Variable from context menu (right click on the object)

### Additional Information
![Display List Inspector - Editing](https://github.com/flashist/flashist.github.io/blob/master/fexamples/images/demo/display-list-inspector_additional-info.gif?raw=true)

#### How to:
1. Click on the **Additional Info** button.
2. Move cursor over some visual elements.
3. Check the additional information next to the hierarchy visual elements.
4. (Optional) Parameters shown in the additional info mode can be modified by changing the `FC.config.displayListSettings.additionalInfoParams` parameter.

### Move Helper
![Display List Inspector - Editing](https://github.com/flashist/flashist.github.io/blob/master/fexamples/images/demo/display-list-inspector_move-helper.gif?raw=true)

#### How to:
1. Click on the **Move Helper** button.
2. Move cursor over some visual elements.
3. Press the **CTRL** button.
4. The text **[MOVABLE]** will be shown next to the current active movable object (if there is no **[MOVABLE]** text, it means that there is no selected objects).
5. Press the arrow keys (← ↑ → ↓) to move the active movable object. Combine the **SHIFT** key and the arrow keys to move objects to the 10px in any direction.
 
# Installation

```sh
npm install @flashist/fconsole @flashist/flibs pixi.js@^8.24.0 gsap howler
```

# Usage with PixiJS 8

```ts
import { FApp } from "@flashist/flibs";
import { FC } from "@flashist/fconsole";

const app = new FApp();
await app.init({ width: 800, height: 600 });
document.body.appendChild(app.canvas);
app.stage.eventMode = "static";
app.stage.hitArea = app.screen;
FC.startInit(app.stage);
FC.visible = true;
```

Set a Pixi object's `label` to identify it in the display list. The console uses
the initialized FApp ticker and pointer, including when inspecting native Pixi objects.

Call `FC.destruction()` before destroying your PixiJS application. It detaches
the console views, keyboard handlers and ticker callbacks. Repeated calls are
safe. `FC.startInit()` releases a previous console before creating the next one.

Run `npm ci` and `npm run build` for a standalone registry build.
To test local changes, build FCore and FLibs first. Run `npm run deps:local`
between install and build in FLibs and FConsole to refresh local copies
without changing the registry lockfiles.
