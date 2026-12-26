import React, { Component, useEffect, useState } from 'react';
import { ShaderFill } from '@figma/expressive-components';
import {
  setup as setupMeshGradient,
  render as renderMeshGradient,
  manifest as manifestMeshGradient,
} from '../../lib/custom-effects/CodeComponentId_3f03519cd6fb9dd0902b984c6179893f45bedc85_8355';

const DESKTOP_SHADER_PARAMS = {
  p02: { x: 0, y: 67, color: { r: 0.9823716878890991, g: 0.9823716878890991, b: 0.9823716878890991, a: 1 } },
  p01: { x: 0, y: 33, color: { r: 0.33920660614967346, g: 0.5599665641784668, b: 0.7868587970733643, a: 1 } },
  p21: { x: 67.16203308105469, y: 40.479671478271484, color: { r: 0.33725491166114807, g: 0.5607843399047852, b: 0.7882353067398071, a: 1 } },
  p30: { x: 100, y: 0, color: { r: 0.12941177189350128, g: 0.40784314274787903, b: 0.6901960968971252, a: 1 } },
  p20: { x: 67, y: 0, color: { r: 0, g: 0.14509804546833038, b: 0.29019609093666077, a: 1 } },
  p03: { x: 0, y: 100, color: { r: 1, g: 1, b: 1, a: 1 } },
  tessellation: 99,
  p33: { x: 100, y: 100, color: { r: 0.8733972311019897, g: 0.9678469300270081, b: 1, a: 1 } },
  p00: { x: 0, y: 0, color: { r: 0, g: 0.14509804546833038, b: 0.29019609093666077, a: 1 } },
  p23: { x: 67, y: 100, color: { r: 1, g: 1, b: 1, a: 1 } },
  p12: { x: 33, y: 67, color: { r: 1, g: 1, b: 1, a: 1 } },
  p22: { x: 67, y: 67, color: { r: 1, g: 1, b: 1, a: 1 } },
  p32: { x: 100, y: 67, color: { r: 1, g: 1, b: 1, a: 1 } },
  p13: { x: 33, y: 100, color: { r: 1, g: 1, b: 1, a: 1 } },
  p10: { x: 33, y: 0, color: { r: 0, g: 0.1448134183883667, b: 0.2916664779186249, a: 1 } },
  p11: { x: 30.568988800048828, y: 38.56744384765625, color: { r: 0.33725491166114807, g: 0.5607843399047852, b: 0.7882353067398071, a: 1 } },
  p31: { x: 100, y: 33, color: { r: 0.33725491166114807, g: 0.5607843399047852, b: 0.7882353067398071, a: 1 } },
};

const MOBILE_SHADER_PARAMS = {
  ...DESKTOP_SHADER_PARAMS,
  p02: { x: 0, y: 79.45480346679688, color: { r: 0.9823716878890991, g: 0.9823716878890991, b: 0.9823716878890991, a: 1 } },
  p01: { x: 0, y: 55.07897186279297, color: { r: 0.33920660614967346, g: 0.5599665641784668, b: 0.7868587970733643, a: 1 } },
  p11: { x: 27.453126907348633, y: 55.55126953125, color: { r: 0.33725491166114807, g: 0.5607843399047852, b: 0.7882353067398071, a: 1 } },
  p21: { x: 62.66134262084961, y: 56.14253234863281, color: { r: 0.33725491166114807, g: 0.5607843399047852, b: 0.7882353067398071, a: 1 } },
  p31: { x: 100, y: 55.64509963989258, color: { r: 0.33725491166114807, g: 0.5607843399047852, b: 0.7882353067398071, a: 1 } },
  p12: { x: 25.037240982055664, y: 78.69996643066406, color: { r: 1, g: 1, b: 1, a: 1 } },
  p22: { x: 64.92276000976562, y: 79.83222198486328, color: { r: 1, g: 1, b: 1, a: 1 } },
  p32: { x: 100, y: 80.20964050292969, color: { r: 1, g: 1, b: 1, a: 1 } },
};

class ShaderErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export default function HeroMeshGradient() {
  const [webGpuReady, setWebGpuReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    let active = true;

    const mq = window.matchMedia('(max-width: 767px)');
    const syncViewport = () => setIsMobile(mq.matches);
    syncViewport();
    mq.addEventListener('change', syncViewport);

    const gpu = (navigator as Navigator & { gpu?: { requestAdapter: () => Promise<unknown> } }).gpu;
    if (typeof navigator !== 'undefined' && gpu) {
      gpu
        .requestAdapter()
        .then((adapter: unknown) => {
          if (active && adapter) {
            setWebGpuReady(true);
          }
        })
        .catch(() => {
          // Gracefully remain on the CSS mesh gradient fallback
        });
    }
    return () => {
      active = false;
      mq.removeEventListener('change', syncViewport);
    };
  }, []);

  const fallbackGradient = isMobile
    ? [
        'radial-gradient(65% 44% at 96% 4%, var(--color-mesh-blue) 0%, rgba(33, 104, 176, 0) 70%)',
        'radial-gradient(58% 36% at 100% 100%, var(--color-mesh-sky) 0%, rgba(223, 247, 255, 0) 70%)',
        'linear-gradient(180deg, var(--color-mesh-navy) 0%, #0f4780 28%, var(--color-mesh-blue-light) 56%, #f8fafc 80%, var(--color-neutral-white) 100%)',
      ].join(', ')
    : [
        'radial-gradient(58% 42% at 96% 4%, var(--color-mesh-blue) 0%, rgba(33, 104, 176, 0) 70%)',
        'radial-gradient(52% 40% at 100% 100%, var(--color-mesh-sky) 0%, rgba(223, 247, 255, 0) 70%)',
        'radial-gradient(60% 34% at 50% 40%, var(--color-mesh-blue-light) 0%, rgba(86, 143, 201, 0) 72%)',
        'linear-gradient(180deg, var(--color-mesh-navy) 0%, #0f4780 18%, var(--color-mesh-blue-light) 38%, #f8fafc 67%, var(--color-neutral-white) 100%)',
      ].join(', ');

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 size-full overflow-hidden"
      style={{
        backgroundColor: 'var(--color-neutral-white)',
        backgroundImage: fallbackGradient,
      }}
    >
      {webGpuReady && (
        <ShaderErrorBoundary>
          <ShaderFill
            key={isMobile ? 'mobile' : 'desktop'}
            className="absolute inset-0 size-full"
            shader={{
              setup: setupMeshGradient,
              render: renderMeshGradient,
              params: isMobile ? MOBILE_SHADER_PARAMS : DESKTOP_SHADER_PARAMS,
              manifest: manifestMeshGradient,
            }}
          />
        </ShaderErrorBoundary>
      )}
    </div>
  );
}
