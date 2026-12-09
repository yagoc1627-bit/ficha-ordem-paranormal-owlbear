const l=Object.freeze({fire:`
    float flameFlicker = 0.88 + 0.12 * sin(age * 25.0 + qx * 18.0 + variant);
    float flameHalf = (0.035 + 0.18 * max(0.0, 1.0 - abs(qx + 0.015) * 4.6)) * flameFlicker;
    float flameWave = 0.018 * sin(qx * 23.0 + age * 17.0 + variant);
    float flameBody = max(abs(y - flameWave) - flameHalf, abs(qx + 0.015) - 0.235);
    float flameTongue = sdCapsule(float2(qx, y), float2(-0.12, 0.01), float2(0.17, 0.015), 0.035);
    float shapeD = min(flameBody, flameTongue);
    float trailD = abs(y - 0.035 * sin(x * 12.0 + age * 10.0 + variant)) - (0.045 + 0.018 * sin(x * 17.0 + age * 9.0));
    float familyLight = clamp(0.35 + 0.35 * (1.0 - abs(y) * 2.0) + 0.25 * sin(qx * 12.0 - age * 9.0), 0.0, 1.0);`,blood:`
    float dropCore = length(float2((qx + 0.005) * 1.65, (y - 0.005) * 1.2)) - (0.145 + 0.004 * variant);
    float dropTip = sdCapsule(float2(qx, y), float2(0.005, 0.08), float2(0.075, 0.205), 0.018);
    float dropOne = length(float2((qx - 0.145) * 2.0, (y + 0.105) * 1.7)) - 0.064;
    float dropTwo = length(float2((qx + 0.16) * 2.2, (y - 0.12) * 1.8)) - 0.052;
    float shapeD = min(min(dropCore, dropTip), min(dropOne, dropTwo));
    float trailD = abs(y - 0.025 * sin(x * 13.0 + age * 8.0)) - 0.037;
    float familyLight = clamp(0.3 + 0.6 * (0.5 + 0.5 * sin(qx * 19.0 + y * 11.0 + age * 8.0)), 0.0, 1.0);`,lightning:`
    float boltY = 0.055 * sin(qx * 27.0 + age * 16.0 + variant) + 0.022 * sin(qx * 61.0 - age * 11.0);
    float mainBolt = abs(y - boltY) - 0.014;
    float forkA = sdCapsule(float2(qx, y), float2(-0.07, boltY - 0.005), float2(-0.19, boltY - 0.145), 0.010);
    float forkB = sdCapsule(float2(qx, y), float2(0.035, boltY + 0.004), float2(0.16, boltY + 0.145), 0.009);
    float forkC = sdCapsule(float2(qx, y), float2(0.11, boltY + 0.035), float2(0.23, boltY - 0.055), 0.008);
    float shapeD = min(mainBolt, min(forkA, min(forkB, forkC)));
    float trailD = abs(y - 0.035 * sin(x * 21.0 + age * 13.0 + variant)) - 0.025;
    float familyLight = clamp(0.45 + 0.45 * sin(qx * 29.0 + age * 22.0), 0.0, 1.0);`,shadow:`
    float wispA = abs(y - (0.12 * sin(qx * 6.0 + age * 8.0 + variant))) - 0.033;
    float wispB = abs(y - (0.16 * sin(qx * 5.0 - age * 7.0 + 1.7))) - 0.024;
    float wispC = abs(y - (0.08 * sin(qx * 9.0 + age * 5.0 + 3.1))) - 0.018;
    float shadowCore = length(float2(qx * 1.1, y * 0.82)) - (0.12 + 0.035 * sin(age * 12.0 + variant));
    float shapeD = min(shadowCore, min(wispA, min(wispB, wispC)));
    float trailD = abs(y - 0.11 * sin(x * 8.0 + age * 8.0 + variant)) - 0.085;
    float familyLight = clamp(0.25 + 0.65 * (0.5 + 0.5 * sin(qx * 14.0 + y * 10.0 + age * 5.0)), 0.0, 1.0);`,blade:`
    float curveY = 0.205 - 1.55 * (qx + 0.015) * (qx + 0.015) + 0.018 * sin(age * 6.283 + variant);
    float curvedCut = max(abs(y - curveY) - 0.026, abs(qx + 0.01) - 0.285);
    float returnCut = max(abs(y + 0.155 + 1.25 * qx * qx) - 0.012, abs(qx + 0.015) - 0.21);
    float shapeD = min(curvedCut, returnCut);
    float trailD = abs(y - 0.018 * sin(x * 10.0 + age * 9.0)) - 0.024;
    float familyLight = clamp(0.45 + 0.5 * (1.0 - abs(y - curveY) * 5.0), 0.0, 1.0);`,bullet:`
    float bulletBody = sdCapsule(float2(qx, y), float2(-0.205, 0.0), float2(0.13, 0.0), 0.060 + 0.002 * variant);
    float noseWidth = (0.066 + 0.002 * variant) * clamp((0.285 - qx) / 0.15, 0.0, 1.0);
    float bulletNose = max(max(abs(y) - noseWidth, qx - 0.285), 0.13 - qx);
    float bulletCore = length(float2((qx + 0.045) * 1.65, y * 2.4)) - 0.095;
    float shapeD = min(bulletBody, min(bulletNose, bulletCore));
    float trailD = abs(y - 0.012 * sin(x * 17.0 + age * 10.0)) - (0.018 + 0.016 * (1.0 - trailAge));
    float familyLight = clamp(0.55 + 0.35 * (1.0 - abs(y) * 7.0) + 0.1 * sin(qx * 17.0), 0.0, 1.0);`,arrow:`
    float arrowSpread = 0.105 + 0.012 * variant;
    float shaft = sdCapsule(float2(qx, y), float2(-0.285, 0.0), float2(0.105, 0.0), 0.014);
    float headA = sdCapsule(float2(qx, y), float2(0.075, arrowSpread), float2(0.255, 0.0), 0.019);
    float headB = sdCapsule(float2(qx, y), float2(0.075, -arrowSpread), float2(0.255, 0.0), 0.019);
    float fletchA = sdCapsule(float2(qx, y), float2(-0.205, 0.0), float2(-0.285, arrowSpread * 0.60), 0.012);
    float fletchB = sdCapsule(float2(qx, y), float2(-0.205, 0.0), float2(-0.285, -arrowSpread * 0.60), 0.012);
    float shapeD = min(min(shaft, min(headA, headB)), min(fletchA, fletchB));
    float trailD = abs(y - 0.012 * sin(x * 12.0 + age * 7.0)) - 0.018;
    float familyLight = clamp(0.38 + 0.58 * (1.0 - abs(y) * 6.0) + 0.08 * sin(qx * 23.0 + variant), 0.0, 1.0);`,arcane:`
    float runeRadius = length(float2(qx, y));
    float runeRing = abs(runeRadius - (0.205 + 0.018 * sin(age * 9.0 + variant))) - 0.014;
    float runeDiamond = abs(qx) / 0.115 + abs(y) / 0.155 - 1.0;
    float runeSlashA = sdCapsule(float2(qx, y), float2(-0.13, -0.08), float2(0.13, 0.08), 0.012);
    float runeSlashB = sdCapsule(float2(qx, y), float2(-0.12, 0.10), float2(0.11, -0.09), 0.009);
    float runeOrb = length(float2(qx * 1.2, y * 1.2)) - 0.047;
    float shapeD = min(min(runeRing, runeDiamond), min(min(runeSlashA, runeSlashB), runeOrb));
    float trailD = abs(y - 0.027 * sin(x * 12.0 + age * 9.0 + variant)) - 0.023;
    float familyLight = clamp(0.35 + 0.45 * (0.5 + 0.5 * sin(qx * 24.0 - y * 18.0 + age * 12.0)), 0.0, 1.0);`,ice:`
    float shardBody = abs(qx) / (0.255 + 0.008 * variant) + abs(y) / (0.125 + 0.004 * variant) - 1.0;
    float facetA = sdCapsule(float2(qx, y), float2(-0.20, -0.075), float2(0.19, 0.07), 0.009);
    float facetB = sdCapsule(float2(qx, y), float2(-0.12, 0.09), float2(0.10, -0.08), 0.008);
    float iceSpurA = sdCapsule(float2(qx, y), float2(-0.025, 0.0), float2(-0.105, 0.17), 0.010);
    float iceSpurB = sdCapsule(float2(qx, y), float2(0.025, 0.0), float2(0.115, -0.16), 0.010);
    float shapeD = min(shardBody, min(min(facetA, facetB), min(iceSpurA, iceSpurB)));
    float trailD = abs(y - 0.022 * sin(x * 13.0 + age * 8.0)) - 0.023;
    float familyLight = clamp(0.52 + 0.40 * (0.5 + 0.5 * sin(qx * 22.0 + y * 16.0)), 0.0, 1.0);`,sonic:`
    float waveRadius = length(float2(qx * 1.12, y));
    float ringA = abs(waveRadius - (0.115 + 0.13 * age)) - 0.014;
    float ringB = abs(waveRadius - (0.245 + 0.11 * age)) - 0.012;
    float ringC = abs(waveRadius - (0.365 + 0.075 * age)) - 0.010;
    float sonicCore = length(float2(qx * 1.1, y)) - 0.055;
    float shapeD = min(min(ringA, ringB), min(ringC, sonicCore));
    float trailD = abs(y - 0.075 * sin(x * 9.0 + age * 13.0 + variant)) - 0.024;
    float familyLight = clamp(0.35 + 0.55 * (0.5 + 0.5 * sin(waveRadius * 42.0 - age * 17.0)), 0.0, 1.0);`}),e=Object.freeze({fire:"0.045, 0.22, 0.025, 3.5",blood:"0.12, 0.14, 0.055, 2.8",lightning:"0.025, 0.16, 0.12, 6.0",shadow:"0.01, 0.22, 0.105, 2.4",blade:"0.18, 0.13, 0.025, 1.7",bullet:"0.22, 0.075, 0.015, 1.6",arrow:"0.25, 0.09, 0.025, 1.35",arcane:"0.055, 0.18, 0.09, 4.2",ice:"0.13, 0.12, 0.035, 2.1",sonic:"0.035, 0.18, 0.065, 4.7"});Object.freeze(Object.keys(l));function o(a){if(typeof a!="string"||!/^#[\da-f]{6}$/i.test(a))throw new TypeError("Cor SkSL inválida.");const t=Number.parseInt(a.slice(1),16);return{x:(t>>>16&255)/255,y:(t>>>8&255)/255,z:(t&255)/255}}function i(a){if(!a||!l[a.theme])throw new TypeError("Tema de animação sem shader SkSL.");return`uniform vec2 size;
uniform float progress;
uniform float tokenSpan;
uniform float variant;
uniform vec3 colorA;
uniform vec3 colorB;

float sdCapsule(vec2 p, vec2 a, vec2 b, float radius) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float denom = max(dot(ba, ba), 0.0001);
  float h = clamp(dot(pa, ba) / denom, 0.0, 1.0);
  return length(pa - ba * h) - radius;
}

float flightPath(float s, float age, float variant, float arc, float wave, float spiral, float freq) {
  float envelope = sin(3.14159265 * s);
  float lift = 4.0 * s * (1.0 - s) * arc;
  float sway = wave * sin(s * freq * 6.2831853 + age * 3.6 + variant * 1.31);
  float coil = spiral * sin(s * freq * 11.309733 - age * 5.0 + variant * 2.07);
  return envelope * (lift + sway + coil);
}

half4 main(float2 coord) {
  vec2 uv = coord / size;
  // Rescale the padded Effect box so x = ±1 are exactly the token centers.
  float x = (uv.x * 2.0 - 1.0) / max(tokenSpan, 0.001);
  float worldY = 1.0 - uv.y * 2.0;
  float t = clamp(progress, 0.0, 1.0);
  // Complete the flight at contact, then hold it in place for the impact.
  float flightTime = clamp(t / 0.82, 0.0, 1.0);
  float age = flightTime * flightTime * (3.0 - 2.0 * flightTime);
  float4 flight = float4(${e[a.theme]});
  float flightArc = flight.x, flightWave = flight.y, flightSpiral = flight.z, flightFreq = flight.w;
  // Token centers are normalized to x = -1 and +1 inside the padded Effect box.
  float travelEdge = 1.0;
  float head = -1.0 + 2.0 * age;
  float q = x - head;
  float aspect = size.x / max(size.y, 0.001);
  // Scale artwork up while keeping very short paths within a useful coordinate range.
  float qx = q * max(aspect, 2.0) * 0.54;
  float coordS = clamp((x + 1.0) * 0.5, 0.0, 1.0);
  float pathY = flightPath(coordS, age, variant, flightArc, flightWave, flightSpiral, flightFreq);
  // Pin both ends to the attacker/target and measure the whole trail from this curve.
  float y = (worldY - pathY) * 0.70;
  float trailSpan = max(head + travelEdge, 0.015);
  float trailAge = clamp((x + travelEdge) / trailSpan, 0.0, 1.0);
  ${l[a.theme]}

  float headGate = 1.0 - smoothstep(0.30, 0.43, abs(qx));
  float shapeInk = (1.0 - smoothstep(0.0, 0.036, shapeD)) * headGate;
  float shapeGlow = exp(-max(shapeD, 0.0) * 15.0);
  float trailGate = step(-travelEdge, x) * step(x, head);
  float trailGlow = exp(-max(trailD, 0.0) * 13.5) * trailGate * (0.24 + 0.66 * trailAge);
  float trailSpark = pow(max(0.0, sin(x * 39.0 + age * 24.0 + variant * 7.0)), 14.0)
    * exp(-abs(y) * 6.5) * trailGate * (0.25 + 0.75 * trailAge);

  // Impact starts only when the flight has finished, centered on the target.
  float impactAge = clamp((t - 0.82) / 0.18, 0.0, 1.0);
  float impactFade = smoothstep(0.0, 0.12, impactAge) * (1.0 - smoothstep(0.80, 1.0, impactAge));
  float impactRadius = 0.08 + 0.31 * impactAge;
  float impactX = (x - 1.0) * max(aspect, 2.0) * 0.54;
  float impactDistance = abs(length(float2(impactX, worldY * 0.70)) - impactRadius) - 0.014;
  float impactGlow = exp(-max(impactDistance, 0.0) * 22.0) * impactFade;
  float impactCore = (1.0 - smoothstep(0.0, 0.024, impactDistance)) * impactFade;

  float pulse = 0.84 + 0.16 * sin(age * 18.84956 + variant * 0.71);
  float sparkle = 0.92 + 0.08 * sin((qx * 25.0 + y * 17.0) + age * 21.0 + variant);
  float luminous = clamp(max(shapeInk * 0.95, max(trailGlow * 0.9, max(trailSpark, max(shapeGlow * 0.26, impactGlow * 0.82)))), 0.0, 1.0);
  float alpha = clamp(max(shapeInk * 0.92 * pulse, max(trailGlow * 0.92, max(trailSpark * 0.82, max(impactCore * 0.76, max(impactGlow * 0.56, shapeGlow * headGate * 0.32))))), 0.0, 0.96);
  // The projectile motifs have a forward-facing nose. Cap every visible layer at
  // the target-center plane, otherwise the nose/impact glow overshoots the token.
  float targetGate = step(x, 1.0);
  alpha *= targetGate;
  float colorMix = clamp(0.12 + shapeInk * (0.40 + familyLight * 0.32) + impactCore * 0.2, 0.0, 1.0);
  vec3 rgb = mix(colorA, colorB, colorMix);
  rgb *= (0.78 + luminous * 0.38) * pulse * sparkle;
  rgb = min(rgb, vec3(1.0));
  // Skia shaders must return premultiplied RGB for SRC_OVER compositing.
  return half4(rgb * alpha, alpha);
}`}export{o as r,i as s};
