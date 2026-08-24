/**
 * Real-Time WebGL Shader Lab & VFX Playground
 * Live fragment shader synthesis with interactive tweakable sliders.
 */

const SHADER_SOURCES = {
  shield: `
    precision highp float;
    uniform vec2 u_resolution;
    uniform float u_time;
    uniform float u_param1; // Distortion
    uniform float u_param2; // Speed
    uniform float u_param3; // Glow

    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.y, u_resolution.x);
      float d = length(uv);
      
      // Hexagonal / Polar grid ripple
      float angle = atan(uv.y, uv.x);
      float ripple = sin(d * 18.0 - u_time * u_param2 * 3.0 + sin(angle * 6.0) * u_param1 * 2.0);
      
      // Fresnel edge ring
      float ring = smoothstep(0.48, 0.45, d) * smoothstep(0.35, 0.45, d);
      float core = (1.0 - smoothstep(0.0, 0.5, d)) * 0.4;
      
      float intensity = (ripple * 0.5 + 0.5) * ring * u_param3 * 2.0 + core;
      
      vec3 col = mix(vec3(0.0, 0.8, 1.0), vec3(1.0, 0.2, 0.8), sin(u_time + d * 5.0) * 0.5 + 0.5);
      col *= intensity;
      col += vec3(0.1, 0.4, 0.8) * ring * 1.5;

      gl_FragColor = vec4(col, 1.0);
    }
  `,

  blackhole: `
    precision highp float;
    uniform vec2 u_resolution;
    uniform float u_time;
    uniform float u_param1; // Distortion
    uniform float u_param2; // Speed
    uniform float u_param3; // Glow

    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.y, u_resolution.x);
      float r = length(uv);
      
      // Gravitational lensing warp
      vec2 warpedUV = uv + (uv / (r * r + 0.02)) * u_param1 * 0.08;
      float warpR = length(warpedUV);
      
      // Accretion disk
      float angle = atan(warpedUV.y, warpedUV.x);
      float spiral = sin(angle * 3.0 + warpR * 12.0 - u_time * u_param2 * 4.0);
      
      float disk = smoothstep(0.15, 0.4, warpR) * (1.0 - smoothstep(0.35, 0.55, warpR));
      float horizon = smoothstep(0.12, 0.15, r);
      
      vec3 fire = vec3(1.0, 0.45, 0.1) * (spiral * 0.5 + 0.5) * disk * u_param3 * 3.0;
      fire += vec3(0.2, 0.1, 0.4) * (1.0 - r);
      fire *= horizon;

      gl_FragColor = vec4(fire, 1.0);
    }
  `,

  water: `
    precision highp float;
    uniform vec2 u_resolution;
    uniform float u_time;
    uniform float u_param1; // Distortion
    uniform float u_param2; // Speed
    uniform float u_param3; // Glow

    void main() {
      vec2 uv = gl_FragCoord.xy / u_resolution.xy;
      
      // Multi-frequency wave synthesis
      float wave1 = sin(uv.x * 12.0 + u_time * u_param2 * 2.0 + uv.y * 6.0 * u_param1);
      float wave2 = cos(uv.y * 14.0 - u_time * u_param2 * 1.5 + uv.x * 8.0);
      float caustics = pow(abs(wave1 + wave2) * 0.5, 3.0) * u_param3;
      
      vec3 deep = vec3(0.02, 0.1, 0.25);
      vec3 shallow = vec3(0.0, 0.7, 0.9);
      vec3 col = mix(deep, shallow, uv.y + caustics * 0.35);
      col += vec3(1.0, 1.0, 1.0) * caustics * 0.6;

      gl_FragColor = vec4(col, 1.0);
    }
  `,

  glitch: `
    precision highp float;
    uniform vec2 u_resolution;
    uniform float u_time;
    uniform float u_param1; // Distortion
    uniform float u_param2; // Speed
    uniform float u_param3; // Glow

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / u_resolution.xy;
      
      // Scanline jitter & RGB split
      float noise = hash(vec2(floor(uv.y * 40.0), floor(u_time * u_param2 * 10.0)));
      float split = step(0.85, noise) * (noise - 0.5) * u_param1 * 0.1;
      
      vec2 uvR = uv + vec2(split, 0.0);
      vec2 uvG = uv;
      vec2 uvB = uv - vec2(split, 0.0);
      
      float r = step(0.5, sin(uvR.y * 80.0 + u_time * 5.0) * 0.5 + 0.5);
      float g = step(0.5, sin(uvG.x * 60.0 - u_time * 3.0) * 0.5 + 0.5);
      float b = step(0.5, cos((uvB.x + uvB.y) * 50.0 + u_time * 4.0) * 0.5 + 0.5);
      
      vec3 col = vec3(r * 1.0, g * 0.2, b * 0.9) * u_param3 * 1.4;
      col *= (0.8 + 0.2 * sin(uv.y * 400.0)); // CRT Scanline

      gl_FragColor = vec4(col, 1.0);
    }
  `
};

class ShaderLab {
  constructor() {
    this.canvas = document.getElementById('shader-canvas');
    if (!this.canvas) return;
    this.gl = this.canvas.getContext('webgl');
    if (!this.gl) return;

    this.currentShaderKey = 'shield';
    this.program = null;
    this.uniforms = {};

    this.param1 = 1.0; // Distortion
    this.param2 = 1.0; // Speed
    this.param3 = 1.0; // Glow

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.createQuadBuffer();
    this.loadProgram(this.currentShaderKey);
    this.bindControls();
    this.render();
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (parent) {
      this.canvas.width = parent.clientWidth;
      this.canvas.height = parent.clientHeight || 440;
      this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    }
  }

  createQuadBuffer() {
    const gl = this.gl;
    const vertices = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1
    ]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  }

  compileShader(type, source) {
    const gl = this.gl;
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  loadProgram(key) {
    const gl = this.gl;
    const vsSource = `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;
    const fsSource = SHADER_SOURCES[key];

    const vs = this.compileShader(gl.VERTEX_SHADER, vsSource);
    const fs = this.compileShader(gl.FRAGMENT_SHADER, fsSource);

    if (!vs || !fs) return;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);

    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(prog));
      return;
    }

    this.program = prog;
    gl.useProgram(prog);

    const posAttr = gl.getAttribLocation(prog, 'position');
    gl.enableVertexAttribArray(posAttr);
    gl.vertexAttribPointer(posAttr, 2, gl.FLOAT, false, 0, 0);

    this.uniforms = {
      resolution: gl.getUniformLocation(prog, 'u_resolution'),
      time: gl.getUniformLocation(prog, 'u_time'),
      param1: gl.getUniformLocation(prog, 'u_param1'),
      param2: gl.getUniformLocation(prog, 'u_param2'),
      param3: gl.getUniformLocation(prog, 'u_param3')
    };
  }

  bindControls() {
    const tabBtns = document.querySelectorAll('.shader-tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentShaderKey = btn.dataset.shader;
        this.loadProgram(this.currentShaderKey);

        if (window.achievementSystem) {
          window.achievementSystem.addXP(20);
          window.achievementSystem.checkShaderAchievement();
        }
      });
    });

    const s1 = document.getElementById('shader-param-distortion');
    const s2 = document.getElementById('shader-param-speed');
    const s3 = document.getElementById('shader-param-glow');

    if (s1) s1.addEventListener('input', (e) => this.param1 = parseFloat(e.target.value));
    if (s2) s2.addEventListener('input', (e) => this.param2 = parseFloat(e.target.value));
    if (s3) s3.addEventListener('input', (e) => this.param3 = parseFloat(e.target.value));
  }

  render() {
    requestAnimationFrame(() => this.render());

    if (!this.gl || !this.program) return;
    const gl = this.gl;
    const time = performance.now() * 0.001;

    gl.useProgram(this.program);
    gl.uniform2f(this.uniforms.resolution, this.canvas.width, this.canvas.height);
    gl.uniform1f(this.uniforms.time, time);
    gl.uniform1f(this.uniforms.param1, this.param1);
    gl.uniform1f(this.uniforms.param2, this.param2);
    gl.uniform1f(this.uniforms.param3, this.param3);

    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.shaderLab = new ShaderLab();
});
