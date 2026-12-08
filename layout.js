// Pure layout math, LTR coordinates. Returns [x1, x2] per box.
// Sides get their natural width if the bar has room at all; the center
// stays at its usual centered position and only shifts when a side needs the space.
export function computeLayout(allocWidth, leftNat, centerNat, rightNat, centerOffset = 0) {
    const centerW = Math.min(centerNat, allocWidth);
    const rightW = Math.min(rightNat, allocWidth - centerW);
    const leftW = Math.min(leftNat, allocWidth - centerW - rightW);
    const ideal = Math.ceil(Math.max(0, (allocWidth - centerW + centerOffset) / 2));
    const centerX = Math.max(leftW, Math.min(ideal, allocWidth - rightW - centerW));
    return {
        left: [0, leftW],
        center: [centerX, centerX + centerW],
        right: [allocWidth - rightW, allocWidth],
    };
}
