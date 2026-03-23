import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float time;
  uniform vec2 resolution;
  varying vec2 vUv;

  // Classic Perlin noise helpers
  vec4 permute(vec4 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
  vec2 fade(vec2 t) { return t*t*t*(t*(t*6.0-15.0)+10.0); }

  float cnoise(vec2 P) {
    vec4 Pi = floor(P.xyxy) + vec4(0.0, 0.0, 1.0, 1.0);
    vec4 Pf = fract(P.xyxy) - vec4(0.0, 0.0, 1.0, 1.0);
    Pi = mod(Pi, 289.0);
    vec4 ix = Pi.xzxz;
    vec4 iy = Pi.yyww;
    vec4 fx = Pf.xzxz;
    vec4 fy = Pf.yyww;
    vec4 i = permute(permute(ix) + iy);
    vec4 gx = 2.0 * fract(i * 0.0243902439) - 1.0;
    vec4 gy = abs(gx) - 0.5;
    vec4 tx = floor(gx + 0.5);
    gx = gx - tx;
    vec2 g00 = vec2(gx.x,gy.x);
    vec2 g10 = vec2(gx.y,gy.y);
    vec2 g01 = vec2(gx.z,gy.z);
    vec2 g11 = vec2(gx.w,gy.w);
    vec4 norm = 1.79284291400159 - 0.85373472095314 *
      vec4(dot(g00,g00), dot(g01,g01), dot(g10,g10), dot(g11,g11));
    g00 *= norm.x; g01 *= norm.y; g10 *= norm.z; g11 *= norm.w;
    float n00 = dot(g00, vec2(fx.x, fy.x));
    float n10 = dot(g10, vec2(fx.y, fy.y));
    float n01 = dot(g01, vec2(fx.z, fy.z));
    float n11 = dot(g11, vec2(fx.w, fy.w));
    vec2 fade_xy = fade(Pf.xy);
    vec2 n_x = mix(vec2(n00, n01), vec2(n10, n11), fade_xy.x);
    float n_xy = mix(n_x.x, n_x.y, fade_xy.y);
    return 2.3 * n_xy;
  }

  // Fractal Brownian motion
  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 8; i++) {
      value += amplitude * cnoise(p);
      p *= 2.0;
      amplitude *= 0.5;
    }
    return value;
  }

  // Domain-warped pattern
  float pattern(vec2 p) {
    vec2 q = vec2(
      fbm(p + vec2(0.0, 0.0)),
      fbm(p + vec2(5.2, 1.3))
    );
    vec2 r = vec2(
      fbm(p + 4.0 * q + vec2(1.7, 9.2) + 0.05 * time),
      fbm(p + 4.0 * q + vec2(8.3, 2.8) + 0.1 * cos(time * 0.1))
    );
    return fbm(p + 4.0 * r);
  }

  // 8x8 Bayer dithering matrix
  float bayer8(vec2 pos) {
    int x = int(mod(pos.x, 8.0));
    int y = int(mod(pos.y, 8.0));
    int index = x + y * 8;
    // Bayer 8x8 threshold values (normalized to 0-1)
    float threshold = 0.0;
    // Row 0
    if (index == 0) threshold = 0.0/64.0;
    else if (index == 1) threshold = 32.0/64.0;
    else if (index == 2) threshold = 8.0/64.0;
    else if (index == 3) threshold = 40.0/64.0;
    else if (index == 4) threshold = 2.0/64.0;
    else if (index == 5) threshold = 34.0/64.0;
    else if (index == 6) threshold = 10.0/64.0;
    else if (index == 7) threshold = 42.0/64.0;
    // Row 1
    else if (index == 8) threshold = 48.0/64.0;
    else if (index == 9) threshold = 16.0/64.0;
    else if (index == 10) threshold = 56.0/64.0;
    else if (index == 11) threshold = 24.0/64.0;
    else if (index == 12) threshold = 50.0/64.0;
    else if (index == 13) threshold = 18.0/64.0;
    else if (index == 14) threshold = 58.0/64.0;
    else if (index == 15) threshold = 26.0/64.0;
    // Row 2
    else if (index == 16) threshold = 12.0/64.0;
    else if (index == 17) threshold = 44.0/64.0;
    else if (index == 18) threshold = 4.0/64.0;
    else if (index == 19) threshold = 36.0/64.0;
    else if (index == 20) threshold = 14.0/64.0;
    else if (index == 21) threshold = 46.0/64.0;
    else if (index == 22) threshold = 6.0/64.0;
    else if (index == 23) threshold = 38.0/64.0;
    // Row 3
    else if (index == 24) threshold = 60.0/64.0;
    else if (index == 25) threshold = 28.0/64.0;
    else if (index == 26) threshold = 52.0/64.0;
    else if (index == 27) threshold = 20.0/64.0;
    else if (index == 28) threshold = 62.0/64.0;
    else if (index == 29) threshold = 30.0/64.0;
    else if (index == 30) threshold = 54.0/64.0;
    else if (index == 31) threshold = 22.0/64.0;
    // Row 4
    else if (index == 32) threshold = 3.0/64.0;
    else if (index == 33) threshold = 35.0/64.0;
    else if (index == 34) threshold = 11.0/64.0;
    else if (index == 35) threshold = 43.0/64.0;
    else if (index == 36) threshold = 1.0/64.0;
    else if (index == 37) threshold = 33.0/64.0;
    else if (index == 38) threshold = 9.0/64.0;
    else if (index == 39) threshold = 41.0/64.0;
    // Row 5
    else if (index == 40) threshold = 51.0/64.0;
    else if (index == 41) threshold = 19.0/64.0;
    else if (index == 42) threshold = 59.0/64.0;
    else if (index == 43) threshold = 27.0/64.0;
    else if (index == 44) threshold = 49.0/64.0;
    else if (index == 45) threshold = 17.0/64.0;
    else if (index == 46) threshold = 57.0/64.0;
    else if (index == 47) threshold = 25.0/64.0;
    // Row 6
    else if (index == 48) threshold = 15.0/64.0;
    else if (index == 49) threshold = 47.0/64.0;
    else if (index == 50) threshold = 7.0/64.0;
    else if (index == 51) threshold = 39.0/64.0;
    else if (index == 52) threshold = 13.0/64.0;
    else if (index == 53) threshold = 45.0/64.0;
    else if (index == 54) threshold = 5.0/64.0;
    else if (index == 55) threshold = 37.0/64.0;
    // Row 7
    else if (index == 56) threshold = 63.0/64.0;
    else if (index == 57) threshold = 31.0/64.0;
    else if (index == 58) threshold = 55.0/64.0;
    else if (index == 59) threshold = 23.0/64.0;
    else if (index == 60) threshold = 61.0/64.0;
    else if (index == 61) threshold = 29.0/64.0;
    else if (index == 62) threshold = 53.0/64.0;
    else if (index == 63) threshold = 21.0/64.0;
    return threshold;
  }

  void main() {
    // Scale UV for noise pattern
    vec2 uv = vUv * 3.0;
    float n = pattern(uv);
    // Remap to 0-1
    float brightness = n * 0.5 + 0.5;

    // Bayer dithering (pixelated coordinates)
    float pixelSize = 2.0;
    vec2 pixelCoord = floor(gl_FragCoord.xy / pixelSize);

    float threshold = bayer8(pixelCoord);
    // Quantize to 4 levels with dithering
    float colorNum = 4.0;
    float dithered = brightness + (threshold - 0.5) / colorNum;
    dithered = floor(dithered * colorNum) / colorNum;
    dithered = clamp(dithered, 0.0, 1.0);

    gl_FragColor = vec4(vec3(dithered), 1.0);
  }
`;

export default function AboutPage({ onBack }) {
  const canvasRef = useRef(null);
  const rendererRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack]);

  useEffect(() => {
    const container = canvasRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.Camera();
    const renderer = new THREE.WebGLRenderer({ antialias: false });
    rendererRef.current = renderer;

    const size = container.clientWidth;
    renderer.setSize(size, size);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    const uniforms = {
      time: { value: 0 },
      resolution: { value: new THREE.Vector2(size, size) },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
    });
    scene.add(new THREE.Mesh(geometry, material));

    const clock = new THREE.Clock();
    const animate = () => {
      uniforms.time.value = clock.getElapsedTime();
      renderer.render(scene, camera);
      frameRef.current = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      const s = container.clientWidth;
      renderer.setSize(s, s);
      uniforms.resolution.value.set(s, s);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameRef.current);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="h-screen w-screen bg-neutral-950 flex items-center justify-center p-8 md:p-16">
      <div className="flex flex-col md:flex-row items-center md:items-center gap-8 md:gap-16 max-w-5xl w-full">
        {/* Animation box — square */}
        <div
          ref={canvasRef}
          className="w-full md:w-[50vh] aspect-square flex-shrink-0"
        />

        {/* About content */}
        <div className="flex-1 min-w-0">
          {/* Name */}
          <h1 className="font-anton text-red-600 text-5xl md:text-6xl mb-6">
            ANSHUMAN<br />MAHALLEY
          </h1>

          {/* Bio */}
          <p className="font-pixel text-gray-400 text-[10px] leading-relaxed mb-8">
            Product Manager. UCLA. Los Angeles.
          </p>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <a
              href="https://linkedin.com/in/anshumahalley"
              target="_blank"
              rel="noopener noreferrer"
              className="font-pixel text-[10px] md:text-xs text-gray-500 hover:text-white transition-colors"
            >
              &gt; LinkedIn
            </a>
            <a
              href="mailto:mahalleyanshuman@gmail.com"
              className="font-pixel text-[10px] md:text-xs text-gray-500 hover:text-white transition-colors"
            >
              &gt; Email
            </a>
            <a
              href="https://www.goodreads.com/review/list/168197447"
              target="_blank"
              rel="noopener noreferrer"
              className="font-pixel text-[10px] md:text-xs text-gray-500 hover:text-white transition-colors"
            >
              &gt; Goodreads
            </a>
          </div>

          {/* Back prompt */}
          <div className="mt-12">
            <span
              className="font-pixel text-[10px] text-gray-600 animate-blink cursor-pointer"
              onClick={onBack}
            >
              Press ESC.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
