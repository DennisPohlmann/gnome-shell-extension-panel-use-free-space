/* exported init */
// GNOME 42-44 build of extension.js (old module system).
const {Clutter} = imports.gi;
const Main = imports.ui.main;
const Me = imports.misc.extensionUtils.getCurrentExtension();
const {computeLayout} = Me.imports.layout;

class PanelUseFreeSpace {
    // The panel's vfunc_allocate calls allocate() on its three boxes from JS.
    // Intercepting those calls per instance works on every GNOME version, unlike
    // replacing the vfunc, which GJS 1.72 (GNOME 42) never calls.
    enable() {
        const {_leftBox, _centerBox, _rightBox} = Main.panel;
        this._boxes = [_leftBox, _centerBox, _rightBox];
        for (const box of this._boxes)
            box.allocate = childBox => Clutter.Actor.prototype.allocate.call(box, this._place(box, childBox));
        Main.panel.queue_relayout();
    }

    disable() {
        for (const box of this._boxes)
            delete box.allocate;
        this._boxes = null;
        Main.panel.queue_relayout();
    }

    _place(box, childBox) {
        const panel = Main.panel;
        const alloc = panel.get_allocation_box();
        const allocWidth = alloc.x2 - alloc.x1;
        const [, leftNat] = panel._leftBox.get_preferred_width(-1);
        const [, centerNat] = panel._centerBox.get_preferred_width(-1);
        const [, rightNat] = panel._rightBox.get_preferred_width(-1);

        // same work-area centering as upstream panel.js
        let centerOffset = 0;
        const monitor = Main.layoutManager.findMonitorForActor(panel);
        if (monitor) {
            const workArea = Main.layoutManager.getWorkAreaForMonitor(monitor.index);
            centerOffset = 2 * (workArea.x - monitor.x) + workArea.width - monitor.width;
        }

        const rtl = panel.get_text_direction() === Clutter.TextDirection.RTL;
        // in RTL the "left" box sits on the right: compute mirrored, then flip
        const l = rtl
            ? computeLayout(allocWidth, rightNat, centerNat, leftNat, centerOffset)
            : computeLayout(allocWidth, leftNat, centerNat, rightNat, centerOffset);
        let range = l.center;
        if (box === panel._leftBox)
            range = rtl ? l.right : l.left;
        else if (box === panel._rightBox)
            range = rtl ? l.left : l.right;

        const placed = new Clutter.ActorBox();
        [placed.x1, placed.x2] = range;
        placed.y1 = childBox.y1;
        placed.y2 = childBox.y2;
        return placed;
    }
}

function init() {
    return new PanelUseFreeSpace();
}
