type Point = { x: number; y: number };

export type PhotoView = Point & { scale: number };

export type PhotoBounds = {
  viewportWidth: number;
  viewportHeight: number;
  imageWidth: number;
  imageHeight: number;
};

export const initialPhotoView: PhotoView = { x: 0, y: 0, scale: 1 };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function constrainPhotoView(view: PhotoView, bounds: PhotoBounds): PhotoView {
  const maxX = Math.max(0, (bounds.imageWidth * view.scale - bounds.viewportWidth) / 2);
  const maxY = Math.max(0, (bounds.imageHeight * view.scale - bounds.viewportHeight) / 2);

  return {
    scale: view.scale,
    x: maxX ? clamp(view.x, -maxX, maxX) : 0,
    y: maxY ? clamp(view.y, -maxY, maxY) : 0,
  };
}

export function zoomPhotoView(
  view: PhotoView,
  factor: number,
  anchor: Point,
  destination: Point,
  bounds: PhotoBounds,
): PhotoView {
  const scale = clamp(view.scale * factor, 1, 4);
  const ratio = scale / view.scale;

  return constrainPhotoView(
    {
      scale,
      x: destination.x - (anchor.x - view.x) * ratio,
      y: destination.y - (anchor.y - view.y) * ratio,
    },
    bounds,
  );
}
