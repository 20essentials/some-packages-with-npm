var e=document.querySelector(`.aurora-shader`);if(e){let t=e.getContext(`webgl`,{alpha:!0,antialias:!1,premultipliedAlpha:!1});if(t){let n=(e,n)=>{let r=t.createShader(e);return r?(t.shaderSource(r,n),t.compileShader(r),t.getShaderParameter(r,t.COMPILE_STATUS)?r:(t.deleteShader(r),null)):null},r=n(t.VERTEX_SHADER,`
        attribute vec2 a_position;
        void main() {
          gl_Position = vec4(a_position, 0.0, 1.0);
        }
      `),i=n(t.FRAGMENT_SHADER,`
        precision highp float;
        uniform vec2 u_resolution;
        uniform float u_time;
        uniform vec2 u_pointer;
        uniform vec3 u_colorA;
        uniform vec3 u_colorB;
        uniform vec3 u_colorC;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float fbm(vec2 p) {
          float value = 0.0;
          float amplitude = 0.5;
          for (int i = 0; i < 4; i++) {
            value += amplitude * noise(p);
            p *= 2.02;
            amplitude *= 0.5;
          }
          return value;
        }

        void main() {
          vec2 uv = gl_FragCoord.xy / u_resolution.xy;
          float scale = min(u_resolution.x, u_resolution.y);
          vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / scale;
          vec2 pointer = (u_pointer - 0.5) * vec2(1.6, 1.0);

          float t = u_time * 0.12;
          vec3 col = vec3(0.0);
          float intensity = 0.0;

          for (int i = 0; i < 4; i++) {
            float fi = float(i);
            float speed = 0.55 + fi * 0.14;
            float offset = fi * 1.9 + t * speed;
            float turbulence = fbm(vec2(p.x * 1.4 + t * 0.25 + fi, fi * 2.3));
            float wave = sin(p.x * (1.5 + fi * 0.55) + offset + turbulence * 2.4);
            float center = wave * 0.36 + (fi - 1.5) * 0.11 + pointer.y * 0.08;
            float curtain = exp(-abs(p.y - center) * (5.0 + fi * 1.4));
            float stria = fbm(vec2(p.x * 7.0 + t * 0.5 + fi * 3.0, p.y * 1.4 - t * 0.15));
            float band = curtain * (0.45 + 0.9 * stria);
            vec3 tint = mix(
              mix(u_colorA, u_colorB, fi / 3.0),
              u_colorC,
              smoothstep(0.25, 0.85, stria)
            );
            col += tint * band;
            intensity += band;
          }

          float glow = exp(-length(p - pointer * 0.35) * 1.9) * 0.22;
          col += u_colorA * glow;

          float bottomFade = smoothstep(-0.85, 0.1, p.y + 0.25);
          float topFade = 1.0 - smoothstep(0.35, 0.95, uv.y);
          col *= bottomFade * topFade;

          float alpha = clamp((intensity * 0.62 + glow) * bottomFade * topFade, 0.0, 0.85);
          gl_FragColor = vec4(col, alpha);
        }
      `),a=t.createProgram();if(r&&i&&a&&(t.attachShader(a,r),t.attachShader(a,i),t.linkProgram(a),t.getProgramParameter(a,t.LINK_STATUS))){t.useProgram(a);let n=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),t.STATIC_DRAW);let r=t.getAttribLocation(a,`a_position`);t.enableVertexAttribArray(r),t.vertexAttribPointer(r,2,t.FLOAT,!1,0,0);let i=t.getUniformLocation(a,`u_resolution`),o=t.getUniformLocation(a,`u_time`),s=t.getUniformLocation(a,`u_pointer`);t.uniform3f(t.getUniformLocation(a,`u_colorA`),.8,.22,.24),t.uniform3f(t.getUniformLocation(a,`u_colorB`),.55,.25,.9),t.uniform3f(t.getUniformLocation(a,`u_colorC`),.15,.8,.85);let c={x:.5,y:.5},l={x:.5,y:.5},u=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,d=()=>{let n=Math.min(window.devicePixelRatio||1,2);e.width=Math.floor(e.clientWidth*n),e.height=Math.floor(e.clientHeight*n),t.viewport(0,0,e.width,e.height)},f=n=>{l.x+=(c.x-l.x)*.05,l.y+=(c.y-l.y)*.05,t.uniform2f(i,e.width,e.height),t.uniform1f(o,n),t.uniform2f(s,l.x,l.y),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLES,0,6)};if(d(),window.addEventListener(`resize`,d),window.addEventListener(`pointermove`,e=>{c.x=e.clientX/window.innerWidth,c.y=1-e.clientY/window.innerHeight}),u)f(0);else{let e=performance.now(),t=n=>{f((n-e)/1e3),requestAnimationFrame(t)};requestAnimationFrame(t)}}}}