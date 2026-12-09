const l=Object.freeze({fire:"float thickness=0.075+0.025*sin(x*24.0+age*15.0+variant); float trailD=abs(y-0.07*sin(x*18.0+age*9.0))-thickness; float shapeD=max(abs(q)-(0.16+0.025*variant),abs(y)-(0.08+0.17*max(0.0,1.0-abs(q)*3.2)));",blood:"float trailD=abs(y-0.035*sin(x*15.0+age*8.0))-0.055; float a=length(float2(q*1.8,y))-0.19; float b=length(float2(q*1.8-0.16,y-0.14))-0.085; float c=length(float2(q*1.8+0.13,y+0.12))-0.075; float shapeD=min(a,min(b,c));",lightning:"float jag=0.12*sin((x+1.0)*(18.0+variant*2.0)+age*14.0); float trailD=abs(y-jag)-0.035; float branch=abs(y-jag-0.11*sin(x*9.0+age*8.0))-0.022; trailD=min(trailD,branch+0.035); float shapeD=abs(y-jag)-0.12;",shadow:"float wave=0.06*sin((x+age)*13.0+variant); float trailD=abs(y-wave)-0.15; float radius=0.18+0.035*sin(age*9.0+variant); float shapeD=length(float2(q*1.45,y*0.85))-radius;",blade:"float slope=0.25+0.11*variant; float trailD=abs(y-0.025*sin(x*12.0+age*7.0))-0.035; float shapeD=abs(y-(q*slope+0.035*sin(age*6.283+variant)))-0.055;",bullet:"float trailD=abs(y)-0.035; float shapeD=length(float2(q*1.7,y*2.2))-0.19;",arrow:"float trailD=abs(y)-0.025; float shaft=abs(y)-0.035; float arrowHead=max(abs(q-0.10)-0.18,abs(y)-0.17); float notch=abs(abs(y)-abs(q-0.10)*0.92)-0.035; float shapeD=min(shaft,min(arrowHead,notch));",arcane:"float angle=atan(y,q); float radius=length(float2(q*1.2,y)); float trailD=abs(y-0.045*sin(x*14.0+age*8.0+variant))-0.03; float ring=abs(radius-(0.17+0.025*sin(angle*4.0+age*6.0+variant)))-0.035; float sigil=abs(abs(q)-abs(y))-0.028; float shapeD=min(ring,sigil);",ice:"float trailD=abs(y)-0.028; float diamond=abs(q)*0.58+abs(y)-0.20; float facet=abs(abs(y)-abs(q)*0.62)-0.025; float shapeD=min(diamond,facet);",sonic:"float trailD=abs(y-0.055*sin(x*11.0+age*10.0))-0.032; float radius=length(float2(q*1.15,y)); float ring1=abs(radius-(0.12+0.025*sin(age*6.283+variant)))-0.025; float ring2=abs(radius-0.27)-0.026; float shapeD=min(ring1,ring2);"});Object.freeze(Object.keys(l));function o(a){if(typeof a!="string"||!/^#[\da-f]{6}$/i.test(a))throw new TypeError("Cor SkSL inválida.");const t=Number.parseInt(a.slice(1),16);return{x:(t>>>16&255)/255,y:(t>>>8&255)/255,z:(t&255)/255}}function s(a){if(!a||!l[a.theme])throw new TypeError("Tema de animação sem shader SkSL.");return Number.isInteger(a.variant)&&Math.max(0,Math.min(4,a.variant)),`uniform vec2 size;
uniform float progress;
uniform float variant;
uniform vec3 colorA;
uniform vec3 colorB;
half4 main(float2 coord) {
  vec2 uv = coord / size;
  float x = uv.x * 2.0 - 1.0;
  float y = 1.0 - uv.y * 2.0;
  float t = clamp(progress, 0.0, 1.0);
  float age = t * t * (3.0 - 2.0 * t);
  float head = -1.0 + 2.0 * age;
  float q = x - head;
  ${l[a.theme]}
  float trailSpan = max(head + 1.0, 0.015);
  float trailAge = clamp((x + 1.0) / trailSpan, 0.0, 1.0);
  float trailMask = step(x, head) * exp(-abs(trailD) * 22.0) * (0.34 + 0.66 * trailAge);
  float core = (1.0 - smoothstep(0.015, 0.10, abs(shapeD))) * (1.0 - smoothstep(0.18, 0.30, abs(q)));
  float halo = exp(-abs(shapeD) * 8.0);
  float pulse = 0.78 + 0.22 * sin(age * 18.84956 + variant * 0.71);
  float alpha = clamp(max(core, trailMask * 0.88) * pulse, 0.0, 0.96);
  vec3 rgb = mix(colorA, colorB, clamp(0.22 + halo * 0.62 + age * 0.16, 0.0, 1.0));
  rgb *= 0.92 + 0.08 * sin(age * 12.56637 + variant);
  return half4(rgb, alpha);
}`}export{o as r,s};
