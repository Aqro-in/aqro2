export interface Liquid {
  begin: (origin: [number, number], aspect: number) => void;
  ready: () => boolean;
  step: (phase: number, t: number, first: number, second: number, reach: number) => void;
  warp: () => WebGLTexture | null;
  dispose: () => void;
}

/** Fallback stub allowing ShaderTransition to use its built-in multi-octave swell liquid shader. */
export function createLiquid(gl: WebGL2RenderingContext): Liquid | null {
  void gl;
  return null;
}
