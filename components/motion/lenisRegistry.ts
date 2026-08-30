/**
 * Lets any component stop and start Lenis without holding the instance.
 *
 * The mobile nav needs the page behind it to stay put while the panel is open.
 * `overflow: hidden` on body alone does not stop Lenis, which drives the
 * document scroll itself, so it has to be told to stop.
 *
 * Same indirection as scrollTriggerRegistry: ScrollProvider registers the
 * controls, and these are no-ops when Lenis is not running — which is exactly
 * the case under reduced motion.
 */

type Controls = { stop: () => void; start: () => void };

let controls: Controls | null = null;

export function setLenisControls(next: Controls | null): void {
  controls = next;
}

export function stopLenis(): void {
  controls?.stop();
}

export function startLenis(): void {
  controls?.start();
}
