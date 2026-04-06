iina.console.log("PiP Toggle plugin loaded");

const pipItem = iina.menu.item(
    "Toggle Picture-in-Picture",
    () => togglePiP(), // The action to run
    {
        keyBinding: "Alt+p" // Optional: adds 'p' as a shortcut
    }
);

// 2. Add it to the Plugin menu
iina.menu.addItem(pipItem);

function togglePiP() {
    const { core } = iina;

    if (core.window.fullscreen) {
        iina.console.log("Exiting Fullscreen...");
        core.window.fullscreen = false;

        // macOS transition delay
        setTimeout(() => {
            core.window.pip = true;
        }, 600);
    } else {
        iina.console.log("Entering Fullscreen...");
        core.window.fullscreen = true;
        core.window.pip = false;
    }
}
