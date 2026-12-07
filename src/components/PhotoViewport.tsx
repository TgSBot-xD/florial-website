import { useEffect, useRef, useState } from "react";

import { constrainPhotoView, initialPhotoView, zoomPhotoView } from "./photo-transform";

type Point = { x: number; y: number };

const midpoint = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

export function PhotoViewport({ src, alt }: { src: string; alt: string }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [view, setView] = useState(initialPhotoView);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return;
    const viewport = element;

    const pointers = new Map<number, Point>();

    function getBounds() {
      const image = imageRef.current;
      if (!image?.naturalWidth || !image.naturalHeight) return;
      const viewportWidth = viewport.clientWidth;
      const viewportHeight = viewport.clientHeight;
      if (!viewportWidth || !viewportHeight) return;
      const fit = Math.min(viewportWidth / image.naturalWidth, viewportHeight / image.naturalHeight);

      return {
        viewportWidth,
        viewportHeight,
        imageWidth: image.naturalWidth * fit,
        imageHeight: image.naturalHeight * fit,
      };
    }

    function relative(point: Point) {
      const rect = viewport.getBoundingClientRect();
      return { x: point.x - rect.left - rect.width / 2, y: point.y - rect.top - rect.height / 2 };
    }

    function zoom(factor: number, anchor: Point, destination = anchor) {
      const bounds = getBounds();
      if (bounds) {
        setView((current) => zoomPhotoView(current, factor, anchor, destination, bounds));
      }
    }

    function pan(dx: number, dy: number) {
      const bounds = getBounds();
      if (bounds) {
        setView((current) =>
          constrainPhotoView({ ...current, x: current.x + dx, y: current.y + dy }, bounds),
        );
      }
    }

    function onWheel(event: WheelEvent) {
      if (!getBounds()) return;
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1;
      const factor = Math.exp(Math.max(-4, Math.min(4, -event.deltaY * unit * 0.0025)));
      zoom(factor, relative({ x: event.clientX, y: event.clientY }));
    }

    function onPointerDown(event: PointerEvent) {
      if (event.button !== 0 || pointers.size >= 2 || !getBounds()) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      viewport.setPointerCapture(event.pointerId);
    }

    function onPointerMove(event: PointerEvent) {
      const previous = pointers.get(event.pointerId);
      if (!previous) return;
      const next = { x: event.clientX, y: event.clientY };
      const other = [...pointers.entries()].find(([id]) => id !== event.pointerId)?.[1];
      pointers.set(event.pointerId, next);

      if (other) {
        const previousDistance = distance(previous, other);
        if (previousDistance > 0) {
          zoom(
            distance(next, other) / previousDistance,
            relative(midpoint(previous, other)),
            relative(midpoint(next, other)),
          );
        }
      } else {
        pan(next.x - previous.x, next.y - previous.y);
      }
    }

    function onPointerEnd(event: PointerEvent) {
      pointers.delete(event.pointerId);
    }

    function onKeyDown(event: KeyboardEvent) {
      const center = { x: 0, y: 0 };
      switch (event.key) {
        case "+":
        case "=":
          zoom(1.25, center);
          break;
        case "-":
          zoom(0.8, center);
          break;
        case "0":
          setView(initialPhotoView);
          break;
        case "ArrowLeft":
          pan(50, 0);
          break;
        case "ArrowRight":
          pan(-50, 0);
          break;
        case "ArrowUp":
          pan(0, 50);
          break;
        case "ArrowDown":
          pan(0, -50);
          break;
        default:
          return;
      }
      event.preventDefault();
    }

    const observer = new ResizeObserver(() => {
      const bounds = getBounds();
      if (bounds) setView((current) => constrainPhotoView(current, bounds));
    });
    observer.observe(viewport);

    viewport.addEventListener("wheel", onWheel, { passive: false });
    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", onPointerEnd);
    viewport.addEventListener("pointercancel", onPointerEnd);
    viewport.addEventListener("lostpointercapture", onPointerEnd);
    viewport.addEventListener("keydown", onKeyDown);

    return () => {
      observer.disconnect();
      viewport.removeEventListener("wheel", onWheel);
      viewport.removeEventListener("pointerdown", onPointerDown);
      viewport.removeEventListener("pointermove", onPointerMove);
      viewport.removeEventListener("pointerup", onPointerEnd);
      viewport.removeEventListener("pointercancel", onPointerEnd);
      viewport.removeEventListener("lostpointercapture", onPointerEnd);
      viewport.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div
      ref={viewportRef}
      role="region"
      aria-label="Просмотр фотографии"
      tabIndex={0}
      data-testid="photo-viewport"
      data-scale={view.scale.toFixed(3)}
      data-offset-x={view.x.toFixed(2)}
      data-offset-y={view.y.toFixed(2)}
      className="lightbox-viewport"
    >
      {failed ? (
        <p role="status" className="lightbox-error">
          Изображение недоступно
        </p>
      ) : (
        <div
          className="lightbox-transform"
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
        >
          <img
            ref={imageRef}
            src={src}
            alt={alt}
            draggable={false}
            data-testid="photo-preview-image"
            onError={() => setFailed(true)}
          />
        </div>
      )}
    </div>
  );
}
