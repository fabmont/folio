import { useEffect, useRef, type ReactNode } from 'react';

type Divider = {
  left: number;
  right: number;
  y: number;
  center: number;
  targetCenter: number;
  displacement: number;
  pull: number;
};

type PointerSample = { x: number; y: number; time: number };

function gaussian(distance: number, spread: number) {
  return Math.exp(-0.5 * (distance / spread) ** 2);
}

function traceDivider(
  context: CanvasRenderingContext2D,
  { left, right, y, center, displacement }: Divider,
) {
  const width = right - left;
  context.beginPath();
  context.moveTo(left, y);

  if (width > 0 && Math.abs(displacement) > 0.1) {
    const peak = Math.max(
      left + width * 0.1,
      Math.min(right - width * 0.1, center),
    );
    const spread = width * 0.27;
    const startWeight = gaussian(left - peak, spread);
    const endWeight = gaussian(right - peak, spread);
    const edgeWeight = (progress: number) =>
      startWeight + (endWeight - startWeight) * progress;
    const height = displacement / (1 - edgeWeight((peak - left) / width));
    const segments = Math.max(12, Math.ceil(width / 18));

    // Subtract the envelope at the endpoints so the ends of each rule stay pinned.
    for (let step = 1; step < segments; step += 1) {
      const progress = step / segments;
      const x = left + width * progress;
      const weight = Math.max(
        0,
        gaussian(x - peak, spread) - edgeWeight(progress),
      );
      context.lineTo(x, y + height * weight);
    }
  }

  context.lineTo(right, y);
}

export function HoverList({
  as: List = 'ul',
  children,
  className,
  listClassName,
}: {
  as?: 'ul' | 'ol' | 'dl';
  children: ReactNode;
  className?: string;
  listClassName?: string;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    const list = wrapper?.firstElementChild;
    const context = canvas?.getContext('2d');
    if (!wrapper || !canvas || !(list instanceof HTMLElement) || !context)
      return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const colors = getComputedStyle(wrapper);
    const overdraw = Number.parseFloat(
      colors.getPropertyValue('--hover-rule-overdraw'),
    );

    let dividers: Divider[] = [];
    let bounds = list.getBoundingClientRect();
    let previousPointer: PointerSample | undefined;
    let verticalSpread = 100;
    let frame = 0;
    let lastFrame = 0;
    let active = false;

    function measure() {
      bounds = list.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(bounds.width * ratio);
      canvas.height = Math.round((bounds.height + overdraw * 2) * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, ratio * overdraw);
      context.lineWidth = 1;
      context.lineCap = 'butt';
      context.strokeStyle = getComputedStyle(wrapper).getPropertyValue('--color-rule').trim();

      const rows = Array.from(
        list.querySelectorAll<HTMLElement>(':scope > [data-hover-row]'),
      );
      verticalSpread = Math.max(
        90,
        Math.min(155, (bounds.height / Math.max(1, rows.length)) * 2.1),
      );
      const edges = rows.flatMap((row, index) => {
        const rect = row.getBoundingClientRect();
        const edge = {
          left: rect.left - bounds.left,
          right: rect.right - bounds.left,
        };
        const bottom = { ...edge, y: rect.bottom - bounds.top - 0.5 };
        return index === 0
          ? [{ ...edge, y: rect.top - bounds.top + 0.5 }, bottom]
          : [bottom];
      });
      dividers = edges.map((edge, index) => ({
        center: (edge.left + edge.right) / 2,
        targetCenter: (edge.left + edge.right) / 2,
        displacement: 0,
        pull: 0,
        ...dividers[index],
        ...edge,
      }));
    }

    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
      active = false;
      delete wrapper.dataset.rulesActive;
    }

    function paint(time: number) {
      frame = 0;
      const elapsed = lastFrame ? Math.min(time - lastFrame, 32) : 16;
      lastFrame = time;
      const fade = Math.exp(-elapsed / 145);
      const verticalEase = 1 - Math.exp(-elapsed / 50);
      const horizontalEase = 1 - Math.exp(-elapsed / 42);
      let moving = false;

      context.clearRect(
        0,
        -overdraw,
        bounds.width,
        bounds.height + overdraw * 2,
      );
      for (const divider of dividers) {
        divider.pull *= fade;
        divider.displacement +=
          (divider.pull - divider.displacement) * verticalEase;
        divider.center +=
          (divider.targetCenter - divider.center) * horizontalEase;
        moving ||=
          Math.abs(divider.pull) > 0.11 ||
          Math.abs(divider.displacement) > 0.11;
        traceDivider(context, divider);
        context.stroke();
      }

      if (moving) schedule();
      else reset();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    function leave() {
      previousPointer = undefined;
    }

    function move(event: PointerEvent) {
      if (
        event.pointerType !== 'mouse' ||
        reducedMotion.matches ||
        !(event.target instanceof Element)
      )
        return;
      const row = event.target.closest('[data-hover-row]');
      const rowBounds = row?.getBoundingClientRect();
      if (
        row?.parentElement !== list ||
        !rowBounds ||
        event.clientX < rowBounds.left ||
        event.clientX > rowBounds.right
      ) {
        leave();
        return;
      }

      const rect = list.getBoundingClientRect();
      const pointer = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        time: event.timeStamp,
      };
      const previous = previousPointer;
      previousPointer = pointer;
      const elapsed = previous
        ? Math.max(8, Math.min(32, pointer.time - previous.time))
        : 16;
      const dx = previous ? pointer.x - previous.x : event.movementX;
      const dy = previous ? pointer.y - previous.y : event.movementY;
      if (!dx && !dy) return;

      if (!active) {
        dividers = [];
        measure();
        active = true;
        wrapper.dataset.rulesActive = '';
      }

      const vertical = Math.tanh(dy / elapsed / 0.72);
      const sideways =
        Math.tanh(Math.abs(dx) / elapsed) * (1 - Math.abs(vertical));
      const crossedFrom = Math.min(pointer.y, previous?.y ?? pointer.y - dy);
      const crossedTo = Math.max(pointer.y, previous?.y ?? pointer.y - dy);

      for (const divider of dividers) {
        const distance = Math.max(
          crossedFrom - divider.y,
          divider.y - crossedTo,
          0,
        );
        const weight = gaussian(distance, verticalSpread);
        const pull =
          (vertical * 18 + sideways * Math.sign(pointer.y - divider.y) * 3) *
          weight;
        const follow = (1 - Math.exp(-elapsed / 22)) * weight;
        const resting =
          Math.abs(divider.displacement) < 0.11 &&
          Math.abs(divider.pull) < 0.11;
        divider.pull += (pull - divider.pull) * follow;
        divider.targetCenter = pointer.x;
        if (resting) divider.center = pointer.x;
      }
      schedule();
    }

    const resize = new ResizeObserver(() => {
      if (!active) return;
      measure();
      schedule();
    });
    resize.observe(list);
    const themeObserver = new MutationObserver(() => {
      if (!active) return;
      measure();
      schedule();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    list.addEventListener('pointermove', move);
    list.addEventListener('pointerleave', leave);
    reducedMotion.addEventListener('change', reset);

    return () => {
      reset();
      resize.disconnect();
      themeObserver.disconnect();
      list.removeEventListener('pointermove', move);
      list.removeEventListener('pointerleave', leave);
      reducedMotion.removeEventListener('change', reset);
    };
  }, []);

  return (
    <div ref={wrapperRef} className={`hover-list relative ${className ?? ''}`}>
      <List className={`hover-rule-list ${listClassName ?? ''}`}>
        {children}
      </List>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="hover-rule-canvas"
      />
    </div>
  );
}
