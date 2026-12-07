import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { constrainPhotoView, initialPhotoView, zoomPhotoView } from "../src/components/photo-transform.ts";

const bounds = { viewportWidth: 400, viewportHeight: 300, imageWidth: 400, imageHeight: 200 };
const center = { x: 0, y: 0 };

describe("photo transform", () => {
  test("keeps the cursor anchor fixed when zooming", () => {
    const anchor = { x: 100, y: 30 };
    assert.deepEqual(zoomPhotoView(initialPhotoView, 2, anchor, anchor, bounds), {
      scale: 2, x: -100, y: -30,
    });
  });
  test("clamps scale and resets offsets when fitting the image", () => {
    const zoomed = zoomPhotoView(initialPhotoView, 10, center, center, bounds);
    assert.equal(zoomed.scale, 4);
    assert.deepEqual(
      zoomPhotoView({ ...zoomed, x: 200, y: 100 }, 0.01, center, center, bounds),
      initialPhotoView,
    );
  });
  test("prevents panning beyond the image edges", () => {
    assert.deepEqual(constrainPhotoView({ scale: 2, x: 1000, y: -1000 }, bounds), {
      scale: 2, x: 200, y: -50,
    });
  });
  test("supports moving the pinch midpoint during zoom", () => {
    assert.deepEqual(zoomPhotoView(initialPhotoView, 2, center, { x: 40, y: 20 }, bounds), {
      scale: 2, x: 40, y: 20,
    });
  });
  test("centers a photo on an axis that does not overflow", () => {
    const portrait = { viewportWidth: 400, viewportHeight: 300, imageWidth: 100, imageHeight: 300 };
    assert.deepEqual(constrainPhotoView({ scale: 2, x: 90, y: -900 }, portrait), {
      scale: 2, x: 0, y: -150,
    });
  });
});
