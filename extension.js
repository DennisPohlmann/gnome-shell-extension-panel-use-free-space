import Clutter from 'gi://Clutter';

import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import {Extension, InjectionManager} from 'resource:///org/gnome/shell/extensions/extension.js';

import {computeLayout} from './layout.js';

export default class PanelUseFreeSpace extends Extension {
    enable() {
        this._injections = new InjectionManager();
        this._injections.overrideMethod(Object.getPrototypeOf(Main.panel), 'vfunc_allocate',
            () => function (box) {
                this.set_allocation(box);

                const allocWidth = box.x2 - box.x1;
                const allocHeight = box.y2 - box.y1;
                const [, leftNat] = this._leftBox.get_preferred_width(-1);
                const [, centerNat] = this._centerBox.get_preferred_width(-1);
                const [, rightNat] = this._rightBox.get_preferred_width(-1);

                // same work-area centering as upstream panel.js
                let centerOffset = 0;
                const monitor = Main.layoutManager.findMonitorForActor(this);
                if (monitor) {
                    const workArea = Main.layoutManager.getWorkAreaForMonitor(monitor.index);
                    centerOffset = 2 * (workArea.x - monitor.x) + workArea.width - monitor.width;
                }

                const rtl = this.get_text_direction() === Clutter.TextDirection.RTL;
                // in RTL the "left" box sits on the right: compute mirrored, then flip
                const l = rtl
                    ? computeLayout(allocWidth, rightNat, centerNat, leftNat, centerOffset)
                    : computeLayout(allocWidth, leftNat, centerNat, rightNat, centerOffset);

                const place = (actor, [x1, x2]) => {
                    const childBox = new Clutter.ActorBox();
                    childBox.x1 = x1;
                    childBox.x2 = x2;
                    childBox.y1 = 0;
                    childBox.y2 = allocHeight;
                    actor.allocate(childBox);
                };
                place(this._leftBox, rtl ? l.right : l.left);
                place(this._centerBox, l.center);
                place(this._rightBox, rtl ? l.left : l.right);
            });
        Main.panel.queue_relayout();
    }

    disable() {
        this._injections.clear();
        this._injections = null;
        Main.panel.queue_relayout();
    }
}
