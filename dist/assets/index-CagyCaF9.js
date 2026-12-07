import{S as xe,C as M,P as Se,A as Me,H as _e,a as ke,V as g,W as Ee,b as V,c as Pe,d as Te,e as be,f as ee,R as ye,T as De,N as Ce,G as P,g as L,h as H,M as T,i as oe,j as N,k as ne,l as _,m as F,n as te,B as z,L as se,o as K,F as Ae,p as Le,D as Ie,O as Oe,q as $e,r as re,s as Re,t as Be,u as Ne,v as ze,I as He,w as Ue,x as qe,y as B,z as R,Q as le,E as ce,J as S,K as je,U as Fe,X as Ke}from"./three-KAsvfkoK.js";import{g as he}from"./gsap-DdEiTQuA.js";import{S as Ge,a as Ve,C as We,F as Ye,R as Je,b as Ze,M as Xe,c as Qe,d as et,e as tt,T as st,G as it,O as at,f as ot,A as nt,g as rt,K as lt,I as ct,h as ht,i as dt,j as ut,k as pt,l as mt,m as gt,n as bt,X as yt,o as ft,E as vt,p as wt,q as xt,r as St,s as Mt,t as _t,u as kt,v as Et,B as Pt,w as Tt,x as Dt,P as Ct,y as At}from"./lucide-CdGieZnv.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(i){if(i.ep)return;i.ep=!0;const o=t(i);fetch(i.href,o)}})();class Lt{constructor(){this.scene=new xe,this.scene.background=new M(198160),this._setupLighting()}_setupLighting(){this.sunLight=new Se(16774628,3.2,0,0),this.sunLight.position.set(0,0,0),this.scene.add(this.sunLight),this.ambientLight=new Me(4941977,.24),this.scene.add(this.ambientLight),this.hemiLight=new _e(8168150,725280,.18),this.scene.add(this.hemiLight)}add(e){this.scene.add(e)}remove(e){this.scene.remove(e)}dispose(){this.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())}),this.scene.clear()}}class It{constructor(e,t){this.camera=new ke(45,e/t,.1,4e3),this.defaultPosition=new g(0,88,168),this.defaultTarget=new g(0,0,0),this.camera.position.copy(this.defaultPosition),this.camera.lookAt(this.defaultTarget)}resize(e,t){e<=0||t<=0||(this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}}class de{static isWebGLAvailable(){try{const e=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(e.getContext("webgl2")||e.getContext("webgl")))}catch{return!1}}constructor(e,t,s){this.renderer=new Ee({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,s,!1),this.renderer.outputColorSpace=V,this.renderer.toneMapping=Pe,this.renderer.toneMappingExposure=1.08}getMaxAnisotropy(){return this.renderer.capabilities.getMaxAnisotropy()}resize(e,t){e<=0||t<=0||(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e,t,!1))}render(e,t){this.renderer.render(e,t)}dispose(){this.renderer.dispose()}}class Ot{constructor(){this.clock=new Te,this.callbacks=new Set,this.rafId=null,this.running=!1,this._tick=this._tick.bind(this)}add(e){return this.callbacks.add(e),()=>this.callbacks.delete(e)}start(){this.running||(this.running=!0,this.clock.start(),this.rafId=window.requestAnimationFrame(this._tick))}stop(){this.running=!1,this.rafId!==null&&(window.cancelAnimationFrame(this.rafId),this.rafId=null),this.clock.stop()}_tick(){if(!this.running)return;const e=Math.min(this.clock.getDelta(),.1),t=this.clock.elapsedTime;for(const s of this.callbacks)s(e,t);this.rafId=window.requestAnimationFrame(this._tick)}dispose(){this.stop(),this.callbacks.clear()}}function ie(a,e=256){const t=document.createElement("canvas");t.width=e,t.height=e;const s=t.getContext("2d"),i=e/2,o=s.createRadialGradient(i,i,0,i,i,i);for(const[n,l]of a)o.addColorStop(n,l);s.fillStyle=o,s.fillRect(0,0,e,e);const r=new be(t);return r.colorSpace=V,r.needsUpdate=!0,r}function $t(a="#6b8cae",e="#385272",t=!1){const s=document.createElement("canvas");s.width=512,s.height=t?32:256;const i=s.getContext("2d");if(t){const r=i.createLinearGradient(0,0,s.width,0);r.addColorStop(0,"rgba(200, 190, 165, 0)"),r.addColorStop(.25,"rgba(220, 205, 175, 0.65)"),r.addColorStop(.58,"rgba(235, 222, 196, 0.8)"),r.addColorStop(.64,"rgba(60, 55, 50, 0.05)"),r.addColorStop(.88,"rgba(205, 192, 166, 0.5)"),r.addColorStop(1,"rgba(205, 192, 166, 0)"),i.fillStyle=r,i.fillRect(0,0,s.width,s.height)}else{const r=i.createLinearGradient(0,0,0,s.height);r.addColorStop(0,e),r.addColorStop(.25,a),r.addColorStop(.5,e),r.addColorStop(.75,a),r.addColorStop(1,e),i.fillStyle=r,i.fillRect(0,0,s.width,s.height),i.globalAlpha=.16;for(let n=0;n<18;n++){i.fillStyle=n%2===0?"#ffffff":"#000000";const l=n/18*s.height;i.fillRect(0,l,s.width,4+n%3*3)}i.globalAlpha=1}const o=new be(s);return o.colorSpace=V,o.wrapS=t?ee:ye,o.wrapT=ee,o.needsUpdate=!0,o}class Rt{constructor(e=4){this.loader=new De,this.cache=new Map,this.maxAnisotropy=Math.min(e,8),this.failedPaths=new Set}load(e,t={}){return this.cache.has(e)?Promise.resolve(this.cache.get(e)):new Promise(s=>{this.loader.load(e,i=>{i.colorSpace=t.isDataMap?Ce:V,i.anisotropy=this.maxAnisotropy,t.isRing||(i.wrapS=ye,i.wrapT=ee),i.needsUpdate=!0,this.cache.set(e,i),s(i)},void 0,()=>{this.failedPaths.add(e);const i=$t(t.colorHex,t.accentHex,!!t.isRing);i.anisotropy=this.maxAnisotropy,this.cache.set(e,i),s(i)})})}async preloadAll(e,t){const s=e.length;let i=0;const o=new Map,r=e.map(async n=>{const l=await this.load(n.path,n.fallback);o.set(n.key,l),i+=1,t&&t(i/s,n.label||n.key)});return await Promise.all(r),o}get(e){return this.cache.get(e)||null}dispose(){for(const e of this.cache.values())e.dispose();this.cache.clear()}}const ue={name:"J2000.0",label:"Jan 01, 2000 12:00 TT"},k=[{id:"sun",name:"Sun",isStar:!0,classification:"G2V Main-Sequence Star",tagline:"The gravitational anchor and radiant energy source of the Solar System.",colorHex:"#fbbf24",accentHex:"#ea580c",texturePath:"./textures/sun/sun.png",visual:{radius:8.5,semiMajorAxis:0},real:{diameterKm:1392700,mass10e24Kg:1988500,massDisplay:"1.9885 × 10³⁰",earthMasses:332946,gravityMs2:274,avgTempC:5500,tempNote:"Photosphere (core ~15,000,000 °C)",distanceAU:0,distanceMillionKm:0,perihelionMillionKm:0,aphelionMillionKm:0,orbitalPeriodDays:0,rotationPeriodHours:609.12,isRetrograde:!1,axialTiltDeg:7.25,moons:0,moonsNote:"8 major planets orbit the Sun",atmosphere:[{gas:"Hydrogen (H)",pct:73.5,color:"#f59e0b"},{gas:"Helium (He)",pct:24.9,color:"#fbbf24"},{gas:"Oxygen, Carbon, Iron & others",pct:1.6,color:"#fb923c"}]},orbit:null,facts:["Contains 99.86% of the total mass of the entire Solar System.","Converts roughly 600 million metric tons of hydrogen into helium every second through nuclear fusion in its core.","Rotates differentially: its equator completes a spin in ~25.4 Earth days, while its poles take ~35 days.","Sunlight takes about 8 minutes and 20 seconds to travel 1 Astronomical Unit (149.6 million km) to Earth."]},{id:"mercury",name:"Mercury",isStar:!1,classification:"Terrestrial Planet",tagline:"The smallest, innermost planet with the highest orbital eccentricity of all eight planets.",colorHex:"#a8a29e",accentHex:"#57534e",orbitColor:"#9ca3af",texturePath:"./textures/planets/mercury.png",bumpTexturePath:"./textures/planets/mercury_bump.png",bumpScale:.045,visual:{radius:.85,semiMajorAxis:15.5},real:{diameterKm:4879,mass10e24Kg:.33,massDisplay:"3.301 × 10²³",earthMasses:.055,gravityMs2:3.7,avgTempC:167,tempNote:"Range: −180 °C (night) to +430 °C (day)",distanceAU:.387,distanceMillionKm:57.9,perihelionMillionKm:46,aphelionMillionKm:69.8,orbitalPeriodDays:87.97,rotationPeriodHours:1407.6,isRetrograde:!1,axialTiltDeg:.03,moons:0,atmosphere:[{gas:"Oxygen (O₂)",pct:42,color:"#38bdf8"},{gas:"Sodium (Na)",pct:29,color:"#fbbf24"},{gas:"Hydrogen (H₂)",pct:22,color:"#a78bfa"},{gas:"Helium & Potassium",pct:7,color:"#94a3b8"}],atmosphereNote:"Ultra-thin surface-bound exosphere"},orbit:{semiMajorAxisAU:.3871,eccentricity:.2056,inclinationDeg:7,ascendingNodeDeg:48.33,argPerihelionDeg:29.12,meanAnomalyJ2000Deg:174.79,periodDays:87.97},facts:["Mercury has the most eccentric orbit (e = 0.2056) and steepest inclination (7.0°) of the eight major planets.","Locked in a 3:2 spin-orbit resonance: it rotates three times on its axis for every two orbits around the Sun.","Despite being closest to the Sun, it is not the hottest planet because it lacks a heat-trapping atmosphere.","Its oversized iron-rich core makes up roughly 85% of the planet’s total radius."]},{id:"venus",name:"Venus",isStar:!1,classification:"Terrestrial Planet",tagline:"A scorching, cloud-shrouded world spinning backwards under a crushing greenhouse atmosphere.",colorHex:"#e5c17d",accentHex:"#b8863b",orbitColor:"#eab308",texturePath:"./textures/planets/venus.png",atmosphereGlow:{color:"#f5d28c",opacity:.22},visual:{radius:1.35,semiMajorAxis:22.5},real:{diameterKm:12104,mass10e24Kg:4.867,massDisplay:"4.867 × 10²⁴",earthMasses:.815,gravityMs2:8.87,avgTempC:464,tempNote:"Hot enough to melt lead across day and night",distanceAU:.723,distanceMillionKm:108.2,perihelionMillionKm:107.5,aphelionMillionKm:108.9,orbitalPeriodDays:224.7,rotationPeriodHours:-5832.5,isRetrograde:!0,axialTiltDeg:177.36,moons:0,atmosphere:[{gas:"Carbon Dioxide (CO₂)",pct:96.5,color:"#f59e0b"},{gas:"Nitrogen (N₂)",pct:3.4,color:"#60a5fa"},{gas:"Sulfur Dioxide & trace",pct:.1,color:"#fde047"}]},orbit:{semiMajorAxisAU:.7233,eccentricity:.0068,inclinationDeg:3.39,ascendingNodeDeg:76.68,argPerihelionDeg:54.88,meanAnomalyJ2000Deg:50.12,periodDays:224.7},facts:["Rotates retrograde (clockwise when viewed from above Earth’s North Pole), so the Sun rises in the west and sets in the east.","A sidereal day on Venus (243 Earth days) is longer than its orbital year (224.7 Earth days).","Surface atmospheric pressure is roughly 92 times Earth’s—comparable to being 900 meters underwater.","Has the most circular orbit of any planet in the Solar System (eccentricity e = 0.0068)."]},{id:"earth",name:"Earth",isStar:!1,classification:"Terrestrial Planet",tagline:"Our dynamic ocean world, tilted 23.44° to drive seasonal cycles and anchored by a large Moon.",colorHex:"#38bdf8",accentHex:"#1d4ed8",orbitColor:"#38bdf8",texturePath:"./textures/planets/earth.png",bumpTexturePath:"./textures/planets/earth_bump.png",bumpScale:.032,roughnessTexturePath:"./textures/planets/earth_roughness.png",nightTexturePath:"./textures/planets/earth_night.png",cloudsTexturePath:"./textures/planets/earth_clouds.png",atmosphereGlow:{color:"#60a5fa",opacity:.28},hasMoon:!0,satellites:[{id:"moon",name:"Moon",radiusFactor:.26,distanceFactor:2.55,periodDays:27.3217,inclinationDeg:5.14,phaseDeg:0,colorHex:"#cbd5e1",texturePath:"./textures/planets/moon.png",bumpTexturePath:"./textures/planets/moon_bump.png",bumpScale:.025}],visual:{radius:1.45,semiMajorAxis:31},real:{diameterKm:12742,mass10e24Kg:5.972,massDisplay:"5.972 × 10²⁴",earthMasses:1,gravityMs2:9.81,avgTempC:15,tempNote:"Supports liquid water across ~71% of surface",distanceAU:1,distanceMillionKm:149.6,perihelionMillionKm:147.1,aphelionMillionKm:152.1,orbitalPeriodDays:365.256,rotationPeriodHours:23.93,isRetrograde:!1,axialTiltDeg:23.44,moons:1,moonsNote:"The Moon (Luna), diameter 3,474 km",atmosphere:[{gas:"Nitrogen (N₂)",pct:78.1,color:"#38bdf8"},{gas:"Oxygen (O₂)",pct:20.9,color:"#34d399"},{gas:"Argon (Ar)",pct:.9,color:"#a78bfa"},{gas:"CO₂ & trace gases",pct:.1,color:"#fbbf24"}]},orbit:{semiMajorAxisAU:1,eccentricity:.0167,inclinationDeg:0,ascendingNodeDeg:0,argPerihelionDeg:102.94,meanAnomalyJ2000Deg:357.53,periodDays:365.256},facts:["Earth’s 23.44° axial tilt—not its slight orbital distance variation—is the primary cause of the four seasons.","Reaches perihelion (closest approach to the Sun) in early January, during Northern Hemisphere winter.","Its magnetic field, generated by a convecting liquid iron outer core, shields the atmosphere from the solar wind.","Earth’s Moon stabilizes our axial tilt over millions of years and drives oceanic tides."]},{id:"mars",name:"Mars",isStar:!1,classification:"Terrestrial Planet",tagline:"The iron-oxide Red Planet home to the largest volcano and canyon system in the Solar System.",colorHex:"#e07a5f",accentHex:"#9a3412",orbitColor:"#f97316",texturePath:"./textures/planets/mars.png",bumpTexturePath:"./textures/planets/mars_bump.png",bumpScale:.04,atmosphereGlow:{color:"#fb923c",opacity:.14},visual:{radius:1.05,semiMajorAxis:41},real:{diameterKm:6779,mass10e24Kg:.642,massDisplay:"6.417 × 10²³",earthMasses:.107,gravityMs2:3.71,avgTempC:-65,tempNote:"Range: −140 °C at poles to +20 °C at equator",distanceAU:1.524,distanceMillionKm:227.9,perihelionMillionKm:206.7,aphelionMillionKm:249.2,orbitalPeriodDays:686.98,rotationPeriodHours:24.62,isRetrograde:!1,axialTiltDeg:25.19,moons:2,moonsNote:"Phobos & Deimos",atmosphere:[{gas:"Carbon Dioxide (CO₂)",pct:95.3,color:"#f97316"},{gas:"Nitrogen (N₂)",pct:2.6,color:"#60a5fa"},{gas:"Argon (Ar)",pct:1.9,color:"#a78bfa"},{gas:"Oxygen & trace",pct:.2,color:"#34d399"}]},orbit:{semiMajorAxisAU:1.5237,eccentricity:.0934,inclinationDeg:1.85,ascendingNodeDeg:49.56,argPerihelionDeg:286.5,meanAnomalyJ2000Deg:19.37,periodDays:686.98},facts:["Olympus Mons rises nearly 22 km above the surrounding plains—almost three times the height of Mount Everest.","Mars has the second most elliptical orbit among the major planets (e = 0.0934), making southern summers noticeably shorter and warmer than northern summers.",'A Martian solar day (called a "sol") lasts 24 hours 39 minutes—remarkably close to an Earth day.',"Ancient river deltas, lakebeds, and hydrated minerals show liquid water once flowed on Mars billions of years ago."]},{id:"jupiter",name:"Jupiter",isStar:!1,classification:"Gas Giant",tagline:"The colossal king of planets, holding more than twice the mass of all other planets combined.",colorHex:"#d9a472",accentHex:"#9c623d",orbitColor:"#d97706",texturePath:"./textures/planets/jupiter.png",satellites:[{id:"io",name:"Io",radiusFactor:.085,distanceFactor:1.55,periodDays:1.7691,inclinationDeg:.05,phaseDeg:25,colorHex:"#e6c86e"},{id:"europa",name:"Europa",radiusFactor:.075,distanceFactor:1.92,periodDays:3.5512,inclinationDeg:.47,phaseDeg:145,colorHex:"#d8e4ec"},{id:"ganymede",name:"Ganymede",radiusFactor:.115,distanceFactor:2.38,periodDays:7.1546,inclinationDeg:.2,phaseDeg:265,colorHex:"#b2aa9e"},{id:"callisto",name:"Callisto",radiusFactor:.105,distanceFactor:2.95,periodDays:16.689,inclinationDeg:.19,phaseDeg:55,colorHex:"#82786e"}],visual:{radius:4.4,semiMajorAxis:62},real:{diameterKm:139820,mass10e24Kg:1898.2,massDisplay:"1.898 × 10²⁷",earthMasses:317.8,gravityMs2:24.79,avgTempC:-110,tempNote:"Measured at 1-bar atmospheric pressure level",distanceAU:5.204,distanceMillionKm:778.5,perihelionMillionKm:740.5,aphelionMillionKm:816.6,orbitalPeriodDays:4332.59,rotationPeriodHours:9.93,isRetrograde:!1,axialTiltDeg:3.13,moons:95,moonsNote:"Includes Galilean moons Io, Europa, Ganymede & Callisto",atmosphere:[{gas:"Hydrogen (H₂)",pct:89.8,color:"#f59e0b"},{gas:"Helium (He)",pct:10.2,color:"#fde68a"}]},orbit:{semiMajorAxisAU:5.2044,eccentricity:.0489,inclinationDeg:1.3,ascendingNodeDeg:100.46,argPerihelionDeg:273.87,meanAnomalyJ2000Deg:20.02,periodDays:4332.59},facts:["Completes a full rotation in just 9 hours 55 minutes—the fastest spin of any planet—causing noticeable flattening at its poles.","The Great Red Spot is a high-pressure anticyclonic storm wider than Earth that has persisted for centuries.","Deep beneath its clouds, immense pressure compresses hydrogen into an electrically conducting liquid metal that drives a vast magnetosphere.","Ganymede, Jupiter’s largest moon, is larger than the planet Mercury."]},{id:"saturn",name:"Saturn",isStar:!1,classification:"Gas Giant",tagline:"A golden gas giant encircled by the most expansive and luminous icy ring system in the Solar System.",colorHex:"#e3cc96",accentHex:"#a38952",orbitColor:"#fcd34d",texturePath:"./textures/planets/saturn.png",rings:{texturePath:"./textures/planets/saturn_ring.png",innerRadiusFactor:1.28,outerRadiusFactor:2.38,opacity:.94},satellites:[{id:"enceladus",name:"Enceladus",radiusFactor:.055,distanceFactor:2.65,periodDays:1.3702,inclinationDeg:.02,phaseDeg:95,colorHex:"#e8f1f8"},{id:"titan",name:"Titan",radiusFactor:.135,distanceFactor:3.35,periodDays:15.9454,inclinationDeg:.35,phaseDeg:215,colorHex:"#dfa85a"}],visual:{radius:3.7,semiMajorAxis:86},real:{diameterKm:116460,mass10e24Kg:568.3,massDisplay:"5.683 × 10²⁶",earthMasses:95.16,gravityMs2:10.44,avgTempC:-140,tempNote:"Measured at 1-bar atmospheric pressure level",distanceAU:9.582,distanceMillionKm:1433.5,perihelionMillionKm:1352.6,aphelionMillionKm:1514.5,orbitalPeriodDays:10759.22,rotationPeriodHours:10.7,isRetrograde:!1,axialTiltDeg:26.73,moons:146,moonsNote:"Includes haze-shrouded Titan & ocean-bearing Enceladus",atmosphere:[{gas:"Hydrogen (H₂)",pct:96.3,color:"#fbbf24"},{gas:"Helium (He)",pct:3.25,color:"#fde68a"},{gas:"Methane & Ammonia",pct:.45,color:"#94a3b8"}]},orbit:{semiMajorAxisAU:9.5826,eccentricity:.0565,inclinationDeg:2.49,ascendingNodeDeg:113.67,argPerihelionDeg:339.39,meanAnomalyJ2000Deg:317.02,periodDays:10759.22},facts:["Saturn’s main rings span ~282,000 km across yet are often only 10 to 30 meters thick, composed mostly of water-ice particles.","Has the lowest average density of any planet (0.687 g/cm³)—lower than liquid water.","A persistent six-sided jet stream forms a ~29,000 km hexagonal wave pattern around its north pole.","Its moon Titan possesses a thick nitrogen-rich atmosphere and liquid hydrocarbon lakes on its surface."]},{id:"uranus",name:"Uranus",isStar:!1,classification:"Ice Giant",tagline:"A pale cyan ice giant tilted 97.77° onto its side, rolling along its orbit with delicate vertical rings.",colorHex:"#7dd3fc",accentHex:"#0ea5e9",orbitColor:"#67e8f9",texturePath:"./textures/planets/uranus.png",rings:{texturePath:"./textures/planets/uranus_ring.png",innerRadiusFactor:1.32,outerRadiusFactor:1.85,opacity:.6},visual:{radius:2.45,semiMajorAxis:112},real:{diameterKm:50724,mass10e24Kg:86.81,massDisplay:"8.681 × 10²⁵",earthMasses:14.54,gravityMs2:8.87,avgTempC:-195,tempNote:"Coldest planetary atmosphere measured (−224 °C minimum)",distanceAU:19.201,distanceMillionKm:2872.5,perihelionMillionKm:2741.3,aphelionMillionKm:3003.6,orbitalPeriodDays:30688.5,rotationPeriodHours:-17.24,isRetrograde:!0,axialTiltDeg:97.77,moons:28,moonsNote:"Named after Shakespeare and Alexander Pope characters",atmosphere:[{gas:"Hydrogen (H₂)",pct:82.5,color:"#38bdf8"},{gas:"Helium (He)",pct:15.2,color:"#bae6fd"},{gas:"Methane (CH₄)",pct:2.3,color:"#22d3ee"}]},orbit:{semiMajorAxisAU:19.201,eccentricity:.0457,inclinationDeg:.77,ascendingNodeDeg:74.01,argPerihelionDeg:96.99,meanAnomalyJ2000Deg:142.24,periodDays:30688.5},facts:["Tilted at 97.77°, Uranus effectively rotates on its side, producing extreme 42-year-long polar summers and winters.","Methane gas in the upper atmosphere absorbs red sunlight and scatters cyan-blue wavelengths back into space.",'Unlike gas giants Jupiter and Saturn, most of Uranus’s mass is a hot, dense mantle of water, ammonia, and methane "ices".',"Encircled by 13 narrow, faint rings discovered in 1977 via stellar occultation."]},{id:"neptune",name:"Neptune",isStar:!1,classification:"Ice Giant",tagline:"The wind-swept, deep-azure frontier planet—the first world discovered through mathematical prediction.",colorHex:"#3b82f6",accentHex:"#1d4ed8",orbitColor:"#60a5fa",texturePath:"./textures/planets/neptune.png",atmosphereGlow:{color:"#3b82f6",opacity:.22},visual:{radius:2.38,semiMajorAxis:138},real:{diameterKm:49244,mass10e24Kg:102.41,massDisplay:"1.024 × 10²⁶",earthMasses:17.15,gravityMs2:11.15,avgTempC:-200,tempNote:"Radiates ~2.6× more internal heat than it receives from the Sun",distanceAU:30.047,distanceMillionKm:4495.1,perihelionMillionKm:4444.5,aphelionMillionKm:4545.7,orbitalPeriodDays:60182,rotationPeriodHours:16.11,isRetrograde:!1,axialTiltDeg:28.32,moons:16,moonsNote:"Dominated by Triton, a large retrograde captured Kuiper Belt object",atmosphere:[{gas:"Hydrogen (H₂)",pct:80,color:"#3b82f6"},{gas:"Helium (He)",pct:19,color:"#93c5fd"},{gas:"Methane (CH₄)",pct:1,color:"#2563eb"}]},orbit:{semiMajorAxisAU:30.047,eccentricity:.0113,inclinationDeg:1.77,ascendingNodeDeg:131.78,argPerihelionDeg:276.34,meanAnomalyJ2000Deg:256.23,periodDays:60182},facts:["Discovered in 1846 after Urbain Le Verrier and John Couch Adams predicted its position from gravitational perturbations in Uranus’s orbit.","Sustains the fastest supersonic winds in the Solar System, exceeding 2,100 km/h.","Completed its very first full 164.8-year orbit since its discovery in July 2011.","Its largest moon, Triton, orbits backwards (retrograde) and erupts nitrogen geysers from a frozen surface."]}],Bt=k.filter(a=>!a.isStar),O=new Map(k.map(a=>[a.id,a]));class Nt{constructor(e,t){this.data=e,this.group=new P,this.group.name="Sun";const s=e.visual.radius;this.baseRadius=s;const i=new L(s,64,48);this.uniforms={uMap:{value:t},uTime:{value:0}};const o=new H({uniforms:this.uniforms,vertexShader:`
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;

        void main() {
          vUv = uv;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        uniform float uTime;

        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;

        void main() {
          // Subtle convective plasma flow using dual counter-drifting photosphere samples
          float t = uTime * 0.018;
          vec2 warp = vec2(
            sin(vUv.y * 16.0 + uTime * 0.45) * 0.0045,
            cos(vUv.x * 18.0 - uTime * 0.38) * 0.0045
          );
          vec2 uvA = vec2(fract(vUv.x + t), clamp(vUv.y + warp.y, 0.002, 0.998));
          vec2 uvB = vec2(fract(vUv.x - t * 0.65 + warp.x), clamp(vUv.y - warp.y * 0.7, 0.002, 0.998));

          vec3 texA = texture2D(uMap, uvA).rgb;
          vec3 texB = texture2D(uMap, uvB).rgb;
          vec3 photosphere = mix(texA, texB, 0.36);

          // Subtle granulation pulse
          float pulse = 0.96 + 0.06 * sin(vUv.x * 28.0 + uTime * 0.9) * cos(vUv.y * 22.0 - uTime * 0.7);
          photosphere *= pulse;

          // Physical solar limb darkening + warm chromospheric edge glow
          float ndotv = max(dot(normalize(vNormal), normalize(vViewDir)), 0.0);
          float limb = pow(ndotv, 0.38);
          vec3 edgeTint = vec3(1.0, 0.42, 0.08);
          vec3 color = mix(edgeTint * 0.95, photosphere * 1.18, limb);

          // Thin hot chromosphere rim
          float rim = pow(1.0 - ndotv, 3.6);
          color += vec3(1.0, 0.62, 0.18) * rim * 0.55;

          gl_FragColor = vec4(color, 1.0);
        }
      `});this.mesh=new T(i,o),this.mesh.name="sun-mesh",this.mesh.userData.bodyId=e.id,this.group.add(this.mesh),this.innerCoronaTex=ie([[0,"rgba(255, 240, 185, 0.85)"],[.32,"rgba(253, 186, 56, 0.42)"],[.65,"rgba(234, 88, 12, 0.12)"],[1,"rgba(234, 88, 12, 0)"]],256);const r=new oe({map:this.innerCoronaTex,color:16765565,transparent:!0,blending:N,depthWrite:!1});this.innerCorona=new ne(r),this.innerCorona.scale.set(s*3.1,s*3.1,1),this.group.add(this.innerCorona),this.outerCoronaTex=ie([[0,"rgba(255, 200, 90, 0.28)"],[.45,"rgba(249, 115, 22, 0.08)"],[1,"rgba(249, 115, 22, 0)"]],256);const n=new oe({map:this.outerCoronaTex,color:16757575,transparent:!0,blending:N,depthWrite:!1});this.outerCorona=new ne(n),this.outerCorona.scale.set(s*5.2,s*5.2,1),this.group.add(this.outerCorona),this.mesh.rotation.z=_.degToRad(e.real.axialTiltDeg),this.worldPosition=new g(0,0,0)}getVisualRadius(){return this.baseRadius}getWorldPosition(e){return e.set(0,0,0)}getInteractableMesh(){return this.mesh}update(e,t=0){this.uniforms.uTime.value+=t;const s=1+Math.sin(this.uniforms.uTime.value*1.15)*.025;this.innerCorona.scale.set(this.baseRadius*3.1*s,this.baseRadius*3.1*s,1);const i=this.data.real.rotationPeriodHours/24;this.mesh.rotation.y=e/i*Math.PI*2*.25}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.innerCorona.material.dispose(),this.outerCorona.material.dispose(),this.innerCoronaTex.dispose(),this.outerCoronaTex.dispose()}}const U=Math.PI/180,G=Math.PI*2,zt=29.7847*29.7847;function fe(a,e){let t=(a+Math.PI)%G;t<0&&(t+=G),t-=Math.PI;let s=t+e*Math.sin(t);for(let i=0;i<6;i++){const o=s-e*Math.sin(s)-t,r=1-e*Math.cos(s),n=o/r;if(s-=n,Math.abs(n)<1e-10)break}return s}function Ht(a,e){const t=a.eccentricity,s=a.inclinationDeg*U,i=a.ascendingNodeDeg*U,o=a.argPerihelionDeg*U,r=a.meanAnomalyJ2000Deg*U,n=Math.cos(i),l=Math.sin(i),c=Math.cos(o),p=Math.sin(o),m=Math.cos(s),b=Math.sin(s);return{a:e,aAU:a.semiMajorAxisAU,e:t,sqrtOneMinusE2:Math.sqrt(1-t*t),meanMotionRadPerDay:G/a.periodDays,m0:r,px:n*c-l*p*m,py:p*b,pz:-(l*c+n*p*m),qx:-n*p-l*c*m,qy:c*b,qz:-(-l*p+n*c*m)}}function Ut(a,e,t){const s=a.m0+a.meanMotionRadPerDay*e,i=fe(s,a.e),o=Math.cos(i),r=Math.sin(i),n=a.a*(o-a.e),l=a.a*a.sqrtOneMinusE2*r;return t.set(a.px*n+a.qx*l,a.py*n+a.qy*l,a.pz*n+a.qz*l),i}function qt(a,e){const t=a.m0+a.meanMotionRadPerDay*e,s=fe(t,a.e),i=a.aAU*(1-a.e*Math.cos(s)),o=Math.sqrt(zt*(2/i-1/a.aAU));return{distanceAU:i,speedKmS:o}}function jt(a){const e=a.a*(1-a.e),t=-a.a*(1+a.e);return{perihelion:new g(a.px*e,a.py*e,a.pz*e),aphelion:new g(a.px*t,a.py*t,a.pz*t)}}function Ft(a,e=192){const t=[];for(let s=0;s<=e;s++){const i=s/e*G,o=a.a*(Math.cos(i)-a.e),r=a.a*a.sqrtOneMinusE2*Math.sin(i);t.push(new g(a.px*o+a.qx*r,a.py*o+a.qy*r,a.pz*o+a.qz*r))}return t}function Kt(a,e,t=128){const s=new Le(a,e,t,1),i=s.attributes.position,o=s.attributes.uv,r=new g;for(let n=0;n<i.count;n++){r.fromBufferAttribute(i,n);const c=(r.length()-a)/(e-a);o.setXY(n,_.clamp(c,0,1),.5)}return o.needsUpdate=!0,s.rotateX(-Math.PI/2),s}function Gt(a,e,t=.24){const s=new L(a*1.055,48,32),i=new H({uniforms:{uColor:{value:new M(e)},uOpacity:{value:t}},vertexShader:`
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 3.2);
        gl_FragColor = vec4(uColor, fresnel * uOpacity);
      }
    `,transparent:!0,depthWrite:!1,blending:N,side:Ae});return new T(s,i)}function Vt(a,e){const t=new L(a*1.003,56,40),s=new H({uniforms:{uNightMap:{value:e}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform sampler2D uNightMap;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vec3 toSun = normalize(-vWorldPos);
        float ndotl = dot(normalize(vWorldNormal), toSun);
        // Smooth transition across twilight terminator into full night hemisphere
        float nightMask = smoothstep(0.14, -0.22, ndotl);
        vec3 lights = texture2D(uNightMap, vUv).rgb * nightMask * 1.25;
        float lum = max(lights.r, max(lights.g, lights.b));
        if (lum < 0.008) discard;
        gl_FragColor = vec4(lights, 1.0);
      }
    `,transparent:!0,depthWrite:!1,blending:N});return new T(t,s)}function Wt(a,e,t,s){return new H({uniforms:{uRingMap:{value:a},uOpacity:{value:e},uPlanetPos:t,uPlanetRadius:s},vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform sampler2D uRingMap;
      uniform float uOpacity;
      uniform vec3 uPlanetPos;
      uniform float uPlanetRadius;

      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vec4 texel = texture2D(uRingMap, vUv);
        float alpha = texel.a * uOpacity;
        if (alpha < 0.01) discard;

        // Analytic ray-sphere intersection from ring point toward Sun at origin (0,0,0)
        vec3 toSun = normalize(-vWorldPos);
        vec3 toPlanet = uPlanetPos - vWorldPos;
        float proj = dot(toPlanet, toSun);

        float sunlit = 1.0;
        if (proj > 0.0) {
          vec3 closestVec = toPlanet - toSun * proj;
          float perpDist = length(closestVec);
          // Feathered penumbra edge across planet's limb
          float edgeShadow = smoothstep(uPlanetRadius * 0.93, uPlanetRadius * 1.04, perpDist);
          sunlit = mix(0.09, 1.0, edgeShadow);
        }

        // Subtle solar warmth and slight ambient scatter so shaded rings retain faint structure
        vec3 color = texel.rgb * (0.96 * sunlit + 0.06);
        gl_FragColor = vec4(color, alpha);
      }
    `,side:Ie,transparent:!0,depthWrite:!1})}function Yt(a,e,t){const s=new L(a*1.0025,56,40),i=new H({uniforms:{uRingMap:{value:e},uPlanetPos:t.planetPos,uRingNormal:t.ringNormal,uRingInner:t.ringInner,uRingOuter:t.ringOuter},vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform sampler2D uRingMap;
      uniform vec3 uPlanetPos;
      uniform vec3 uRingNormal;
      uniform float uRingInner;
      uniform float uRingOuter;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vec3 toSun = normalize(-vWorldPos);
        float ndotl = dot(normalize(vWorldNormal), toSun);
        if (ndotl <= 0.02) discard;

        vec3 n = normalize(uRingNormal);
        float denom = dot(toSun, n);
        if (abs(denom) < 0.001) discard;

        // Intersect ray from surface toward Sun with equatorial ring plane
        float t = dot(uPlanetPos - vWorldPos, n) / denom;
        if (t <= 0.0) discard;

        vec3 hit = vWorldPos + toSun * t;
        float dist = length(hit - uPlanetPos);
        if (dist < uRingInner || dist > uRingOuter) discard;

        float u = clamp((dist - uRingInner) / max(uRingOuter - uRingInner, 0.001), 0.0, 1.0);
        float ringOpacity = texture2D(uRingMap, vec2(u, 0.5)).a;
        float shadowAlpha = ringOpacity * 0.62 * smoothstep(0.02, 0.2, ndotl);
        if (shadowAlpha < 0.01) discard;

        gl_FragColor = vec4(0.02, 0.025, 0.04, shadowAlpha);
      }
    `,transparent:!0,depthWrite:!1});return new T(s,i)}class Jt{constructor(e,t){this.data=e,this.orbitCache=Ht(e.orbit,e.visual.semiMajorAxis),this.baseRadius=e.visual.radius,this.scaleMultiplier=1,this.group=new P,this.group.name=`planet-group-${e.id}`,this.bodyScaleGroup=new P,this.group.add(this.bodyScaleGroup),this.tiltGroup=new P;const s=_.degToRad(e.real.axialTiltDeg);this.tiltGroup.rotation.z=s,this.bodyScaleGroup.add(this.tiltGroup);const i=new L(this.baseRadius,56,40),o={map:t.surface,roughness:t.roughness?1:e.id==="earth"?.62:.84,metalness:.04};t.bump&&(o.bumpMap=t.bump,o.bumpScale=e.bumpScale??.035),t.roughness&&(o.roughnessMap=t.roughness);const r=new F(o);if(this.mesh=new T(i,r),this.mesh.name=`planet-mesh-${e.id}`,this.mesh.userData.bodyId=e.id,this.tiltGroup.add(this.mesh),this.nightLightsMesh=null,t.night&&(this.nightLightsMesh=Vt(this.baseRadius,t.night),this.mesh.add(this.nightLightsMesh)),this.cloudsMesh=null,t.clouds){const p=new L(this.baseRadius*1.016,48,32),m=new F({map:t.clouds,transparent:!0,opacity:.82,depthWrite:!1,roughness:.9});this.cloudsMesh=new T(p,m),this.tiltGroup.add(this.cloudsMesh)}if(this.atmosphereMesh=null,e.atmosphereGlow&&(this.atmosphereMesh=Gt(this.baseRadius,e.atmosphereGlow.color,e.atmosphereGlow.opacity),this.tiltGroup.add(this.atmosphereMesh)),this.ringMesh=null,this.ringShadowShell=null,this._ringUniforms=null,e.rings&&t.ring){const p=this.baseRadius*e.rings.innerRadiusFactor,m=this.baseRadius*e.rings.outerRadiusFactor,b=new g(0,1,0).applyEuler(this.tiltGroup.rotation).normalize();this._ringUniforms={planetPos:{value:new g},planetRadius:{value:this.baseRadius},ringNormal:{value:b},ringInner:{value:p},ringOuter:{value:m}};const f=Kt(p,m,144),w=Wt(t.ring,e.rings.opacity,this._ringUniforms.planetPos,this._ringUniforms.planetRadius);this.ringMesh=new T(f,w),this.ringMesh.userData.bodyId=e.id,this.tiltGroup.add(this.ringMesh),e.id==="saturn"&&(this.ringShadowShell=Yt(this.baseRadius,t.ring,this._ringUniforms),this.tiltGroup.add(this.ringShadowShell))}this.axisIndicator=this._createAxisIndicator(),this.axisIndicator.visible=!1,this.tiltGroup.add(this.axisIndicator);const n=Math.max(this.baseRadius*1.35,1.9),l=new L(n,16,12),c=new te({visible:!1});this.hitMesh=new T(l,c),this.hitMesh.userData.bodyId=e.id,this.bodyScaleGroup.add(this.hitMesh),this.satellitesGroup=new P,this.bodyScaleGroup.add(this.satellitesGroup),this.satellites=[],Array.isArray(e.satellites)&&e.satellites.length>0&&this._createSatellites(e.satellites,t.satellites||new Map),this.update(0,0)}_createAxisIndicator(){const e=this.baseRadius*1.65,t=[new g(0,-e,0),new g(0,e,0)],s=new z().setFromPoints(t),i=new se({color:3718648,transparent:!0,opacity:.85});return new K(s,i)}_createSatellites(e,t){for(const s of e){const i=this.baseRadius*s.distanceFactor,o=this.baseRadius*s.radiusFactor,r=new P;r.name=`satellite-pivot-${s.id}`;const n=this.data.id==="earth"?0:this.data.real.axialTiltDeg;r.rotation.z=_.degToRad(n+s.inclinationDeg),this.satellitesGroup.add(r);const l=t.get(`${s.id}:surface`)||null,c=t.get(`${s.id}:bump`)||null,p=l?{map:l,roughness:.92,metalness:.02}:{color:new M(s.colorHex||"#cbd5e1"),roughness:.86,metalness:.04};c&&(p.bumpMap=c,p.bumpScale=s.bumpScale??.025);const m=new L(o,28,20),b=new F(p),f=new T(m,b);f.position.set(i,0,0),r.add(f);const w=[],E=72;for(let A=0;A<=E;A++){const $=A/E*Math.PI*2;w.push(new g(Math.cos($)*i,0,Math.sin($)*i))}const D=new z().setFromPoints(w),J=new se({color:9741240,transparent:!0,opacity:this.data.id==="earth"?.34:.22}),I=new K(D,J);r.add(I),this.satellites.push({id:s.id,name:s.name,periodDays:s.periodDays,phaseRad:_.degToRad(s.phaseDeg||0),dist:i,pivot:r,mesh:f,orbitLine:I})}}setScaleMultiplier(e){this.scaleMultiplier=e,this.bodyScaleGroup.scale.setScalar(e),this._ringUniforms&&this.data.rings&&(this._ringUniforms.planetRadius.value=this.baseRadius*e,this._ringUniforms.ringInner.value=this.baseRadius*this.data.rings.innerRadiusFactor*e,this._ringUniforms.ringOuter.value=this.baseRadius*this.data.rings.outerRadiusFactor*e)}setAxisVisible(e){this.axisIndicator.visible=!!e}setMoonVisible(e){this.satellitesGroup.visible=!!e}getVisualRadius(){return this.baseRadius*this.scaleMultiplier}getWorldPosition(e){return e.copy(this.group.position)}getInteractableMesh(){return this.hitMesh}getTelemetry(e){return qt(this.orbitCache,e)}update(e,t){Ut(this.orbitCache,e,this.group.position),this._ringUniforms&&this._ringUniforms.planetPos.value.copy(this.group.position);const s=this.data.real.rotationPeriodHours;if(s!==0){const i=Math.abs(s)/24,o=this.data.real.isRetrograde?-1:1,r=Math.PI*2/Math.max(i,.35),n=o*e*Math.min(r*.12,1.8);this.mesh.rotation.y=n,this.cloudsMesh&&(this.cloudsMesh.rotation.y=n*1.12)}if(this.satellites.length>0&&this.satellitesGroup.visible)for(let i=0;i<this.satellites.length;i++){const o=this.satellites[i],r=o.phaseRad+e/o.periodDays*Math.PI*2;o.mesh.position.set(Math.cos(r)*o.dist,0,-Math.sin(r)*o.dist),o.mesh.rotation.y=r+Math.PI}}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.hitMesh.geometry.dispose(),this.hitMesh.material.dispose(),this.axisIndicator.geometry.dispose(),this.axisIndicator.material.dispose(),this.nightLightsMesh&&(this.nightLightsMesh.geometry.dispose(),this.nightLightsMesh.material.dispose()),this.cloudsMesh&&(this.cloudsMesh.geometry.dispose(),this.cloudsMesh.material.dispose()),this.atmosphereMesh&&(this.atmosphereMesh.geometry.dispose(),this.atmosphereMesh.material.dispose()),this.ringMesh&&(this.ringMesh.geometry.dispose(),this.ringMesh.material.dispose()),this.ringShadowShell&&(this.ringShadowShell.geometry.dispose(),this.ringShadowShell.material.dispose());for(const e of this.satellites)e.mesh.geometry.dispose(),e.mesh.material.dispose(),e.orbitLine.geometry.dispose(),e.orbitLine.material.dispose();this.satellites.length=0}}class Zt{constructor(e,t,s="#38bdf8"){this.bodyId=e,this.baseColor=new M(s),this.highlightColor=new M("#38bdf8"),this.apsides=jt(t),this.group=new P,this.group.name=`orbit-group-${e}`;const i=Ft(t,220),o=new z().setFromPoints(i),r=new se({color:this.baseColor,transparent:!0,opacity:.28,depthWrite:!1});this.line=new K(o,r),this.line.name=`orbit-${e}`,this.group.add(this.line),this.apsidesGroup=new P,this.apsidesGroup.visible=!1,this.group.add(this.apsidesGroup);const n=Math.max(.35,Math.min(1.05,t.a*.015)),l=new Oe(n,0),c=new te({color:3462041});this.periMarker=new T(l,c),this.periMarker.position.copy(this.apsides.perihelion),this.apsidesGroup.add(this.periMarker);const p=new te({color:16096779});this.aphMarker=new T(l,p),this.aphMarker.position.copy(this.apsides.aphelion),this.apsidesGroup.add(this.aphMarker);const m=new z().setFromPoints([this.apsides.perihelion,this.apsides.aphelion]),b=new $e({color:9741240,transparent:!0,opacity:.34,dashSize:Math.max(.8,t.a*.04),gapSize:Math.max(.6,t.a*.03),depthWrite:!1});this.apsidesLine=new K(m,b),this.apsidesLine.computeLineDistances(),this.apsidesGroup.add(this.apsidesLine),this._markerGeo=l,this._orbitsVisible=!0,this._selected=!1}getApsides(){return this.apsides}setVisible(e){this._orbitsVisible=!!e,this.line.visible=this._orbitsVisible,this.apsidesGroup.visible=this._orbitsVisible&&this._selected}setHighlighted(e,t=!1){this._selected=!!t,e?(this.line.material.opacity=.85,this.line.material.color.copy(this.highlightColor)):(this.line.material.opacity=.28,this.line.material.color.copy(this.baseColor)),this.apsidesGroup.visible=this._orbitsVisible&&this._selected}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this._markerGeo.dispose(),this.periMarker.material.dispose(),this.aphMarker.material.dispose(),this.apsidesLine.geometry.dispose(),this.apsidesLine.material.dispose()}}class Xt{constructor(e=3600){this.group=new P,this.group.name="Starfield",this.starTexture=ie([[0,"rgba(255, 255, 255, 1)"],[.35,"rgba(235, 245, 255, 0.85)"],[.7,"rgba(180, 210, 255, 0.2)"],[1,"rgba(180, 210, 255, 0)"]],64),this.points=this._buildStars(e),this.group.add(this.points)}_buildStars(e){const t=new Float32Array(e*3),s=new Float32Array(e*3),i=[new M("#dbeafe"),new M("#f8fafc"),new M("#e0f2fe"),new M("#fef3c7"),new M("#fed7aa"),new M("#bfdbfe")];let o=42197;const r=()=>(o=o*1664525+1013904223>>>0,o/4294967296),n=.48,l=Math.cos(n),c=Math.sin(n);for(let b=0;b<e;b++){const f=b<e*.32,w=950+r()*750,E=r()*Math.PI*2;let D;if(f){const X=(r()+r()+r()-1.5)*.24;D=Math.PI*.5+X}else D=Math.acos(2*r()-1);let J=w*Math.sin(D)*Math.cos(E),I=w*Math.cos(D),A=w*Math.sin(D)*Math.sin(E);if(f){const X=I*l-A*c,we=I*c+A*l;I=X,A=we}t[b*3]=J,t[b*3+1]=I,t[b*3+2]=A;const $=i[Math.floor(r()*i.length)],Z=f?.35+r()*.45:.45+r()*.55;s[b*3]=$.r*Z,s[b*3+1]=$.g*Z,s[b*3+2]=$.b*Z}const p=new z;p.setAttribute("position",new re(t,3)),p.setAttribute("color",new re(s,3));const m=new Re({size:3.4,sizeAttenuation:!0,map:this.starTexture,vertexColors:!0,transparent:!0,opacity:.92,depthWrite:!1,blending:N});return new Be(p,m)}dispose(){this.points.geometry.dispose(),this.points.material.dispose(),this.starTexture.dispose()}}class Qt{constructor(e=1200){this.count=e,this.group=new P,this.group.name="MainAsteroidBelt",this.semiMajor=new Float32Array(e),this.eccentricity=new Float32Array(e),this.phase0=new Float32Array(e),this.meanMotion=new Float32Array(e),this.inclinationY=new Float32Array(e),this.nodeAngle=new Float32Array(e),this.scaleX=new Float32Array(e),this.scaleY=new Float32Array(e),this.scaleZ=new Float32Array(e),this.spinRate=new Float32Array(e),this.rotOffset=new Float32Array(e),this._dummy=new Ne,this._lastDays=Number.NaN,this.mesh=this._buildInstancedMesh(),this.group.add(this.mesh),this.update(0)}_buildInstancedMesh(){const e=new ze(1,0),t=e.attributes.position;for(let c=0;c<t.count;c++){const p=t.getX(c),m=t.getY(c),b=t.getZ(c),f=.86+.26*Math.abs(Math.sin(p*7.3+m*11.1+b*5.7));t.setXYZ(c,p*f,m*f*.82,b*f)}e.computeVertexNormals();const s=new F({color:16777215,roughness:.92,metalness:.08,flatShading:!0}),i=new He(e,s,this.count);i.instanceMatrix.setUsage(Ue),i.frustumCulled=!1;let o=88421;const r=()=>(o=o*1664525+1013904223>>>0,o/4294967296),n=new M,l=[7038304,8222318,9406333,6117460,10260349];for(let c=0;c<this.count;c++){const m=51.5+(r()+r()-1)*5.4,b=.02+r()*.11,f=r()*Math.PI*2,w=1680*Math.pow(m/51.5,1.5);this.semiMajor[c]=m,this.eccentricity[c]=b,this.phase0[c]=f,this.meanMotion[c]=Math.PI*2/w,this.inclinationY[c]=(r()-.5)*4.4,this.nodeAngle[c]=r()*Math.PI*2;const E=.075+Math.pow(r(),3.4)*.24;this.scaleX[c]=E*(.75+r()*.55),this.scaleY[c]=E*(.65+r()*.45),this.scaleZ[c]=E*(.75+r()*.55),this.spinRate[c]=(r()-.5)*.35,this.rotOffset[c]=r()*Math.PI*2,n.setHex(l[Math.floor(r()*l.length)]);const D=.8+r()*.35;n.multiplyScalar(D),i.setColorAt(c,n)}return i.instanceColor&&(i.instanceColor.needsUpdate=!0),i}setVisible(e){this.group.visible=!!e}update(e){if(!this.group.visible||e===this._lastDays)return;this._lastDays=e;const t=this._dummy;for(let s=0;s<this.count;s++){const i=this.semiMajor[s],o=this.eccentricity[s],r=this.phase0[s]+this.meanMotion[s]*e,n=r+2*o*Math.sin(r),l=i*(1-o*Math.cos(r)),c=l*Math.cos(n),p=-l*Math.sin(n),m=Math.sin(n-this.nodeAngle[s])*this.inclinationY[s];t.position.set(c,m,p);const b=this.rotOffset[s]+e*this.spinRate[s];t.rotation.set(b*.7,b,b*.4),t.scale.set(this.scaleX[s],this.scaleY[s],this.scaleZ[s]),t.updateMatrix(),this.mesh.setMatrixAt(s,t.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}}class es{constructor(e){this.textureManager=e,this.group=new P,this.group.name="SolarSystemRoot",this.sun=null,this.planets=new Map,this.bodies=new Map,this.orbits=new Map,this.starfield=null,this.asteroidBelt=null,this.interactableMeshes=[]}async init(e){const t=[];for(const i of k)if(t.push({key:`${i.id}:surface`,path:i.texturePath,label:i.name,fallback:{colorHex:i.colorHex,accentHex:i.accentHex}}),i.bumpTexturePath&&t.push({key:`${i.id}:bump`,path:i.bumpTexturePath,label:`${i.name} Topography`,fallback:{colorHex:"#808080",accentHex:"#606060",isDataMap:!0}}),i.roughnessTexturePath&&t.push({key:`${i.id}:roughness`,path:i.roughnessTexturePath,label:`${i.name} Oceans`,fallback:{colorHex:"#b0b0b0",accentHex:"#909090",isDataMap:!0}}),i.nightTexturePath&&t.push({key:`${i.id}:night`,path:i.nightTexturePath,label:`${i.name} Night Lights`,fallback:{colorHex:"#000000",accentHex:"#000000"}}),i.cloudsTexturePath&&t.push({key:`${i.id}:clouds`,path:i.cloudsTexturePath,label:`${i.name} Clouds`,fallback:{colorHex:"#ffffff",accentHex:"#cbd5e1"}}),i.rings&&t.push({key:`${i.id}:ring`,path:i.rings.texturePath,label:`${i.name} Rings`,fallback:{colorHex:i.colorHex,accentHex:i.accentHex,isRing:!0}}),Array.isArray(i.satellites))for(const o of i.satellites)o.texturePath&&t.push({key:`${i.id}:sat:${o.id}:surface`,path:o.texturePath,label:o.name,fallback:{colorHex:o.colorHex||"#cbd5e1",accentHex:"#64748b"}}),o.bumpTexturePath&&t.push({key:`${i.id}:sat:${o.id}:bump`,path:o.bumpTexturePath,label:`${o.name} Relief`,fallback:{colorHex:"#808080",accentHex:"#606060",isDataMap:!0}});const s=await this.textureManager.preloadAll(t,e);this.starfield=new Xt(3800),this.group.add(this.starfield.group),this.asteroidBelt=new Qt(1200),this.group.add(this.asteroidBelt.group);for(const i of k)if(i.isStar)this.sun=new Nt(i,s.get(`${i.id}:surface`)),this.group.add(this.sun.group),this.bodies.set(i.id,this.sun),this.interactableMeshes.push(this.sun.getInteractableMesh());else{const o=new Map;if(Array.isArray(i.satellites))for(const c of i.satellites){const p=s.get(`${i.id}:sat:${c.id}:surface`),m=s.get(`${i.id}:sat:${c.id}:bump`);p&&o.set(`${c.id}:surface`,p),m&&o.set(`${c.id}:bump`,m)}const r={surface:s.get(`${i.id}:surface`),bump:s.get(`${i.id}:bump`)||null,roughness:s.get(`${i.id}:roughness`)||null,night:s.get(`${i.id}:night`)||null,clouds:s.get(`${i.id}:clouds`)||null,ring:s.get(`${i.id}:ring`)||null,satellites:o},n=new Jt(i,r);this.group.add(n.group),this.planets.set(i.id,n),this.bodies.set(i.id,n),this.interactableMeshes.push(n.getInteractableMesh());const l=new Zt(i.id,n.orbitCache,i.orbitColor||"#38bdf8");this.group.add(l.group),this.orbits.set(i.id,l)}}getBody(e){return this.bodies.get(e)||null}getOrbit(e){return this.orbits.get(e)||null}getInteractableMeshes(){return this.interactableMeshes}applySettings(e){for(const t of this.orbits.values())t.setVisible(e.showOrbits);for(const t of this.planets.values())t.setAxisVisible(e.showAxialTilt),t.setMoonVisible(e.showMoon),t.setScaleMultiplier(e.planetScaleMultiplier);this.asteroidBelt&&this.asteroidBelt.setVisible(e.showAsteroidBelt)}setHighlightedBody(e,t=null){for(const[s,i]of this.orbits.entries()){const o=s===e,r=o||s===t;i.setHighlighted(r,o)}}update(e,t){this.sun&&this.sun.update(e,t);for(const s of this.planets.values())s.update(e,t);this.asteroidBelt&&this.asteroidBelt.update(e)}dispose(){this.starfield&&this.starfield.dispose(),this.asteroidBelt&&this.asteroidBelt.dispose(),this.sun&&this.sun.dispose();for(const e of this.planets.values())e.dispose();for(const e of this.orbits.values())e.dispose();this.planets.clear(),this.bodies.clear(),this.orbits.clear(),this.interactableMeshes.length=0}}const W=Date.UTC(2e3,0,1,12,0,0),Y=864e5;function ts(a){const e=new Date(W+a*Y),t=e.getUTCFullYear(),s=e.toLocaleString("en-US",{month:"short",timeZone:"UTC"}),i=String(e.getUTCDate()).padStart(2,"0");return`${s} ${i}, ${t}`}function ss(a){const e=new Date(W+a*Y),t=String(Math.max(1900,Math.min(2199,e.getUTCFullYear()))).padStart(4,"0"),s=String(e.getUTCMonth()+1).padStart(2,"0"),i=String(e.getUTCDate()).padStart(2,"0");return`${t}-${s}-${i}`}function is(){return(Date.now()-W)/Y}function as(a){if(!a||typeof a!="string")return null;const e=a.split("-").map(Number);if(e.length!==3||e.some(s=>Number.isNaN(s)))return null;const t=Date.UTC(e[0],e[1]-1,e[2],12,0,0);return Number.isNaN(t)?null:(t-W)/Y}function u(a,e=2){return a==null||Number.isNaN(a)?"—":Number(a).toLocaleString("en-US",{minimumFractionDigits:0,maximumFractionDigits:e})}function os(a){if(!a||a<=0)return"—";if(a<730)return`${u(a,2)} Earth days`;const e=a/365.256;return`${u(e,2)} Earth years (${u(a,0)} d)`}function ns(a,e=!1){if(a==null)return"—";const t=Math.abs(a),s=e?" (retrograde)":"";return t>=48?`${u(t/24,2)} Earth days${s}`:`${u(t,2)} hours${s}`}function rs(a){return a<1?`${u(a*24,1)} hrs/s`:a<365?`${u(a,1)} days/s`:`${u(a/365.25,2)} yrs/s`}function ls(a){return Math.round(a+273.15)}const pe={isPlaying:!0,daysPerSecond:12,timeDirection:1,showOrbits:!0,showLabels:!0,showAxialTilt:!1,showMoon:!0,showAsteroidBelt:!0,planetScaleMultiplier:1};class cs{constructor(e={}){this.state={...pe,...e,elapsedDays:0,selectedBodyId:null,focusedBodyId:null,activeDemo:null},this.listeners=new Set}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}_emit(e="state"){for(const t of this.listeners)t(this.state,e)}update(e){this.state.isPlaying&&(this.state.elapsedDays+=e*this.state.daysPerSecond*this.state.timeDirection)}togglePlay(){this.state.isPlaying=!this.state.isPlaying,this._emit("play")}setPlaying(e){this.state.isPlaying!==e&&(this.state.isPlaying=!!e,this._emit("play"))}toggleDirection(){this.state.timeDirection=this.state.timeDirection>=0?-1:1,this._emit("direction")}setDirection(e){const t=e<0?-1:1;this.state.timeDirection!==t&&(this.state.timeDirection=t,this._emit("direction"))}stepDays(e){const t=Number(e);Number.isNaN(t)||(this.state.elapsedDays+=t,this._emit("date"))}jumpToToday(){this.state.elapsedDays=is(),this._emit("date")}setDateFromISO(e){const t=as(e);t!==null&&(this.state.elapsedDays=t,this._emit("date"))}setSpeed(e){const t=Math.max(.1,Math.min(365,Number(e)||12));this.state.daysPerSecond=t,this._emit("speed")}reset(){this.state.elapsedDays=0,this.state.daysPerSecond=pe.daysPerSecond,this.state.timeDirection=1,this.state.isPlaying=!0,this._emit("reset")}setShowOrbits(e){this.state.showOrbits=!!e,this._emit("settings")}setShowLabels(e){this.state.showLabels=!!e,this._emit("settings")}setShowAxialTilt(e){this.state.showAxialTilt=!!e,this._emit("settings")}setShowMoon(e){this.state.showMoon=!!e,this._emit("settings")}setShowAsteroidBelt(e){this.state.showAsteroidBelt=!!e,this._emit("settings")}setPlanetScaleMultiplier(e){this.state.planetScaleMultiplier=Math.max(.6,Math.min(1.8,Number(e)||1)),this._emit("settings")}setSelectedBody(e){this.state.selectedBodyId=e||null,this._emit("selection")}setFocusedBody(e){this.state.focusedBodyId=e||null,this._emit("focus")}setActiveDemo(e){this.state.activeDemo=e||null,this._emit("demo")}}const me={type:"change"},ae={type:"start"},ve={type:"end"},q=new je,ge=new Fe,hs=Math.cos(70*_.DEG2RAD),v=new g,x=2*Math.PI,y={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Q=1e-6;class ds extends qe{constructor(e,t=null){super(e,t),this.state=y.NONE,this.enabled=!0,this.target=new g,this.cursor=new g,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:B.ROTATE,MIDDLE:B.DOLLY,RIGHT:B.PAN},this.touches={ONE:R.ROTATE,TWO:R.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new g,this._lastQuaternion=new le,this._lastTargetPosition=new g,this._quat=new le().setFromUnitVectors(e.up,new g(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ce,this._sphericalDelta=new ce,this._scale=1,this._panOffset=new g,this._rotateStart=new S,this._rotateEnd=new S,this._rotateDelta=new S,this._panStart=new S,this._panEnd=new S,this._panDelta=new S,this._dollyStart=new S,this._dollyEnd=new S,this._dollyDelta=new S,this._dollyDirection=new g,this._mouse=new S,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ps.bind(this),this._onPointerDown=us.bind(this),this._onPointerUp=ms.bind(this),this._onContextMenu=xs.bind(this),this._onMouseWheel=ys.bind(this),this._onKeyDown=fs.bind(this),this._onTouchStart=vs.bind(this),this._onTouchMove=ws.bind(this),this._onMouseDown=gs.bind(this),this._onMouseMove=bs.bind(this),this._interceptControlDown=Ss.bind(this),this._interceptControlUp=Ms.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(me),this.update(),this.state=y.NONE}update(e=null){const t=this.object.position;v.copy(t).sub(this.target),v.applyQuaternion(this._quat),this._spherical.setFromVector3(v),this.autoRotate&&this.state===y.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(s)&&isFinite(i)&&(s<-Math.PI?s+=x:s>Math.PI&&(s-=x),i<-Math.PI?i+=x:i>Math.PI&&(i-=x),s<=i?this._spherical.theta=Math.max(s,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+i)/2?Math.max(s,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(v.setFromSpherical(this._spherical),v.applyQuaternion(this._quatInverse),t.copy(this.target).add(v),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const n=v.length();r=this._clampDistance(n*this._scale);const l=n-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const n=new g(this._mouse.x,this._mouse.y,0);n.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new g(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(n),this.object.updateMatrixWorld(),r=v.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(q.origin.copy(this.object.position),q.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(q.direction))<hs?this.object.lookAt(this.target):(ge.setFromNormalAndCoplanarPoint(this.object.up,this.target),q.intersectPlane(ge,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Q||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Q||this._lastTargetPosition.distanceToSquared(this.target)>Q?(this.dispatchEvent(me),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?x/60*this.autoRotateSpeed*e:x/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){v.setFromMatrixColumn(t,0),v.multiplyScalar(-e),this._panOffset.add(v)}_panUp(e,t){this.screenSpacePanning===!0?v.setFromMatrixColumn(t,1):(v.setFromMatrixColumn(t,0),v.crossVectors(this.object.up,v)),v.multiplyScalar(e),this._panOffset.add(v)}_pan(e,t){const s=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;v.copy(i).sub(this.target);let o=v.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/s.clientHeight,this.object.matrix),this._panUp(2*t*o/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),i=e-s.left,o=t-s.top,r=s.width,n=s.height;this._mouse.x=i/r*2-1,this._mouse.y=-(o/n)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(x*this._rotateDelta.x/t.clientHeight),this._rotateUp(x*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(x*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-x*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(x*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-x*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(s,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(s,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,i=e.pageY-t.y,o=Math.sqrt(s*s+i*i);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),i=.5*(e.pageX+s.x),o=.5*(e.pageY+s.y);this._rotateEnd.set(i,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(x*this._rotateDelta.x/t.clientHeight),this._rotateUp(x*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(s,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,i=e.pageY-t.y,o=Math.sqrt(s*s+i*i);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(e.pageX+t.x)*.5,n=(e.pageY+t.y)*.5;this._updateZoomParameters(r,n)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new S,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function us(a){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(a.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(a)&&(this._addPointer(a),a.pointerType==="touch"?this._onTouchStart(a):this._onMouseDown(a)))}function ps(a){this.enabled!==!1&&(a.pointerType==="touch"?this._onTouchMove(a):this._onMouseMove(a))}function ms(a){switch(this._removePointer(a),this._pointers.length){case 0:this.domElement.releasePointerCapture(a.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ve),this.state=y.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function gs(a){let e;switch(a.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case B.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(a),this.state=y.DOLLY;break;case B.ROTATE:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=y.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=y.ROTATE}break;case B.PAN:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=y.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=y.PAN}break;default:this.state=y.NONE}this.state!==y.NONE&&this.dispatchEvent(ae)}function bs(a){switch(this.state){case y.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(a);break;case y.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(a);break;case y.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(a);break}}function ys(a){this.enabled===!1||this.enableZoom===!1||this.state!==y.NONE||(a.preventDefault(),this.dispatchEvent(ae),this._handleMouseWheel(this._customWheelEvent(a)),this.dispatchEvent(ve))}function fs(a){this.enabled!==!1&&this._handleKeyDown(a)}function vs(a){switch(this._trackPointer(a),this._pointers.length){case 1:switch(this.touches.ONE){case R.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(a),this.state=y.TOUCH_ROTATE;break;case R.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(a),this.state=y.TOUCH_PAN;break;default:this.state=y.NONE}break;case 2:switch(this.touches.TWO){case R.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(a),this.state=y.TOUCH_DOLLY_PAN;break;case R.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(a),this.state=y.TOUCH_DOLLY_ROTATE;break;default:this.state=y.NONE}break;default:this.state=y.NONE}this.state!==y.NONE&&this.dispatchEvent(ae)}function ws(a){switch(this._trackPointer(a),this.state){case y.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(a),this.update();break;case y.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(a),this.update();break;case y.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(a),this.update();break;case y.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(a),this.update();break;default:this.state=y.NONE}}function xs(a){this.enabled!==!1&&a.preventDefault()}function Ss(a){a.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ms(a){a.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class _s{constructor(e,t){this.camera=e,this.domElement=t,this.controls=new ds(e,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.rotateSpeed=.72,this.controls.zoomSpeed=.95,this.controls.panSpeed=.75,this.controls.minDistance=2.6,this.controls.maxDistance=560,this.overviewPos=new g(0,88,168),this.overviewTarget=new g(0,0,0),this.focusedBody=null,this._lastBodyPos=new g,this._currBodyPos=new g,this._deltaPos=new g,this._desiredCamPos=new g,this._isTransitioning=!1,this._activeTween=null}_cancelTween(){this._activeTween&&(this._activeTween.kill(),this._activeTween=null),this._isTransitioning=!1}focusOnBody(e,t={}){if(!e)return;this._cancelTween(),this.focusedBody=e,e.getWorldPosition(this._lastBodyPos);const s=e.getVisualRadius(),i=!!e.data?.rings,o=t.distanceFactor||(e.data.isStar?4:i?5.2:4.4),r=Math.max(s*o,4.8),n=this._currBodyPos.copy(this._lastBodyPos);if(n.lengthSq()<.001)n.set(.55,.36,.75).normalize();else{n.normalize();const f=-n.z,w=n.x;n.set(n.x*.45+f*.82,.34,n.z*.45+w*.82).normalize()}this._desiredCamPos.copy(this._lastBodyPos).addScaledVector(n,r),this.controls.minDistance=Math.max(s*1.6,2);const l=this.camera.position.clone(),c=this.controls.target.clone(),p=this._desiredCamPos.clone().sub(this._lastBodyPos),m={t:0};this._isTransitioning=!0;const b=t.duration??1.1;this._activeTween=he.to(m,{t:1,duration:b,ease:"power3.inOut",onUpdate:()=>{if(!this.focusedBody)return;this.focusedBody.getWorldPosition(this._currBodyPos);const f=this._currBodyPos.x+p.x,w=this._currBodyPos.y+p.y,E=this._currBodyPos.z+p.z;this.camera.position.set(_.lerp(l.x,f,m.t),_.lerp(l.y,w,m.t),_.lerp(l.z,E,m.t)),this.controls.target.set(_.lerp(c.x,this._currBodyPos.x,m.t),_.lerp(c.y,this._currBodyPos.y,m.t),_.lerp(c.z,this._currBodyPos.z,m.t)),this._lastBodyPos.copy(this._currBodyPos)},onComplete:()=>{this._isTransitioning=!1,this._activeTween=null,this.focusedBody&&this.focusedBody.getWorldPosition(this._lastBodyPos)}})}moveToView(e,t=[0,0,0],s=1.15){this._cancelTween(),this.focusedBody=null,this.controls.minDistance=4;const i=this.camera.position.clone(),o=this.controls.target.clone(),r=new g(e[0],e[1],e[2]),n=new g(t[0],t[1],t[2]),l={t:0};this._isTransitioning=!0,this._activeTween=he.to(l,{t:1,duration:s,ease:"power3.inOut",onUpdate:()=>{this.camera.position.lerpVectors(i,r,l.t),this.controls.target.lerpVectors(o,n,l.t)},onComplete:()=>{this._isTransitioning=!1,this._activeTween=null}})}resetOverview(e=1.15){this.moveToView([this.overviewPos.x,this.overviewPos.y,this.overviewPos.z],[this.overviewTarget.x,this.overviewTarget.y,this.overviewTarget.z],e)}clearFocus(){this.focusedBody=null,this.controls.minDistance=4}update(){this.focusedBody&&!this._isTransitioning&&(this.focusedBody.getWorldPosition(this._currBodyPos),this._deltaPos.subVectors(this._currBodyPos,this._lastBodyPos),this.camera.position.add(this._deltaPos),this.controls.target.add(this._deltaPos),this._lastBodyPos.copy(this._currBodyPos)),this.controls.update()}dispose(){this._cancelTween(),this.controls.dispose()}}class ks{constructor(e,t,s,i){this.domElement=e,this.camera=t,this.getInteractables=s,this.callbacks=i||{},this.raycaster=new Ke,this.pointer=new S,this._downPos={x:0,y:0},this._hoveredId=null,this._onPointerDown=this._onPointerDown.bind(this),this._onPointerUp=this._onPointerUp.bind(this),this._onPointerMove=this._onPointerMove.bind(this),this._onPointerLeave=this._onPointerLeave.bind(this),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerleave",this._onPointerLeave)}_updatePointer(e){const t=this.domElement.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1}_hitTest(e){this._updatePointer(e),this.raycaster.setFromCamera(this.pointer,this.camera);const t=this.getInteractables(),s=this.raycaster.intersectObjects(t,!1);return s.length>0&&s[0].object.userData.bodyId||null}_onPointerDown(e){this._downPos.x=e.clientX,this._downPos.y=e.clientY}_onPointerUp(e){if(e.button!==0)return;const t=e.clientX-this._downPos.x,s=e.clientY-this._downPos.y;if(t*t+s*s>36)return;const i=this._hitTest(e);i&&this.callbacks.onSelect&&this.callbacks.onSelect(i)}_onPointerMove(e){if(e.pointerType==="touch")return;const t=this._hitTest(e);t!==this._hoveredId?(this._hoveredId=t,this.domElement.style.cursor=t?"pointer":"grab",this.callbacks.onHover&&this.callbacks.onHover(t,e.clientX,e.clientY)):t&&this.callbacks.onHoverMove&&this.callbacks.onHoverMove(t,e.clientX,e.clientY)}_onPointerLeave(){this._hoveredId!==null&&(this._hoveredId=null,this.domElement.style.cursor="grab",this.callbacks.onHover&&this.callbacks.onHover(null,0,0))}dispose(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerleave",this._onPointerLeave)}}class Es{constructor(){this.root=document.getElementById("loading-screen"),this.statusEl=document.getElementById("loading-status"),this.barFill=document.getElementById("loading-bar-fill"),this.barTrack=this.root?.querySelector(".loading-bar-track")}setProgress(e,t=""){const s=Math.round(Math.max(0,Math.min(1,e))*100);this.barFill&&(this.barFill.style.width=`${s}%`),this.barTrack&&this.barTrack.setAttribute("aria-valuenow",String(s)),this.statusEl&&(this.statusEl.textContent=t?`Loading textures: ${t} (${s}%)`:`Initializing Solaris 3D (${s}%)`)}hide(){this.root&&(this.root.classList.add("fade-out"),window.setTimeout(()=>{this.root.classList.add("hidden")},450))}}class Ps{constructor(e,t){this.container=e,this.onSelectBody=t,this.visible=!0,this.orbitsVisible=!0,this.selectedId=null,this.items=new Map,this._projVec=new g,this._worldPos=new g,this.periLabelEl=null,this.aphLabelEl=null,this._buildLabels()}_buildLabels(){const e=document.createDocumentFragment();for(const t of k){const s=document.createElement("button");s.type="button",s.className=`planet-label${t.isStar?" is-star":""}`,s.dataset.bodyId=t.id,s.setAttribute("aria-label",`Select ${t.name}`),s.innerHTML=`<span class="label-dot" style="background:${t.colorHex}"></span><span class="label-text">${t.name}</span>`,s.addEventListener("click",i=>{i.stopPropagation(),this.onSelectBody&&this.onSelectBody(t.id)}),e.appendChild(s),this.items.set(t.id,{el:s,data:t})}this.periLabelEl=document.createElement("div"),this.periLabelEl.className="apsis-label apsis-peri",this.periLabelEl.style.opacity="0",e.appendChild(this.periLabelEl),this.aphLabelEl=document.createElement("div"),this.aphLabelEl.className="apsis-label apsis-aph",this.aphLabelEl.style.opacity="0",e.appendChild(this.aphLabelEl),this.container.appendChild(e)}setVisible(e){this.visible=!!e;for(const t of this.items.values())t.el.style.display=this.visible?"inline-flex":"none"}setOrbitsVisible(e){this.orbitsVisible=!!e,this.orbitsVisible||this._hideApsides()}setSelected(e){this.selectedId=e||null;for(const[s,i]of this.items.entries())i.el.classList.toggle("active",s===this.selectedId);const t=this.selectedId?O.get(this.selectedId):null;t&&!t.isStar?(this.periLabelEl.innerHTML=`<span class="apsis-dot"></span><span>Perihelion · ${u(t.real.perihelionMillionKm,1)}M km</span>`,this.aphLabelEl.innerHTML=`<span class="apsis-dot"></span><span>Aphelion · ${u(t.real.aphelionMillionKm,1)}M km</span>`):this._hideApsides()}_hideApsides(){this.periLabelEl&&(this.periLabelEl.style.opacity="0"),this.aphLabelEl&&(this.aphLabelEl.style.opacity="0")}_projectElement(e,t,s,i,o,r=0){if(this._projVec.copy(t),this._projVec.y+=r,this._projVec.project(s),this._projVec.z>1||this._projVec.z<-1||this._projVec.x<-1.12||this._projVec.x>1.12||this._projVec.y<-1.12||this._projVec.y>1.12){e.style.opacity="0",e.style.pointerEvents="none";return}const n=this._projVec.x*i+i,l=-this._projVec.y*o+o;e.style.transform=`translate3d(${n.toFixed(1)}px, ${l.toFixed(1)}px, 0) translate(-50%, -100%)`,e.style.opacity="1",e.tagName==="BUTTON"&&(e.style.pointerEvents="auto")}update(e,t,s,i){if(s<=0||i<=0)return;const o=s*.5,r=i*.5;if(this.visible)for(const[n,l]of this.items.entries()){const c=e.getBody(n);c&&(c.getWorldPosition(this._worldPos),this._projectElement(l.el,this._worldPos,t,o,r,c.getVisualRadius()*1.25+.65))}if(this.selectedId&&this.orbitsVisible){const n=e.getOrbit(this.selectedId);if(n){const{perihelion:l,aphelion:c}=n.getApsides();this._projectElement(this.periLabelEl,l,t,o,r,1.35),this._projectElement(this.aphLabelEl,c,t,o,r,1.35)}else this._hideApsides()}else this._hideApsides()}dispose(){this.container.innerHTML="",this.items.clear()}}const Ts={play:At,pause:Ct,reset:Dt,search:Tt,book:Pt,compare:Et,quiz:kt,fullscreen:_t,exitFullscreen:Mt,settings:St,overview:xt,eye:wt,eyeOff:vt,tag:ft,close:yt,chevronLeft:bt,chevronRight:gt,focus:mt,globe:pt,sparkles:ut,check:dt,wrong:ht,info:ct,keyboard:lt,menu:rt,arrowRight:nt,sun:ot,orbit:at,gauge:it,thermometer:st,scale:tt,ruler:et,clock:Qe,moon:Xe,help:Ze,rewind:Je,fastForward:Ye,calendar:We,stepBack:Ve,stepForward:Ge};function d(a,e=16,t=""){const s=Ts[a];if(!s)return"";const i=s.map(([o,r])=>{const n=Object.entries(r).map(([l,c])=>`${l}="${c}"`).join(" ");return`<${o} ${n}></${o}>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" class="icon ${t}" aria-hidden="true">${i}</svg>`}function h(a){return String(a).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Ds(a){const e=a?.target;if(!e)return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable}class Cs{constructor(e,t){this.container=e,this.callbacks=t||{},this.searchQuery="",this.selectedId=null,this.collapsed=!1,this._render(),this._bindEvents()}_render(){this.container.innerHTML=`
      <div class="sidebar-header">
        <div class="sidebar-title-row">
          <span class="sidebar-heading">Celestial Bodies</span>
          <button
            type="button"
            class="icon-btn sidebar-collapse-btn"
            data-action="toggle-sidebar"
            title="Collapse navigation"
            aria-label="Collapse navigation"
          >
            ${d("chevronLeft",16)}
          </button>
        </div>
        <div class="search-field">
          <span class="search-icon">${d("search",14)}</span>
          <input
            type="search"
            id="planet-search-input"
            class="search-input"
            placeholder="Search planet…"
            autocomplete="off"
            aria-label="Search for a planet by name"
          />
        </div>
      </div>
      <nav class="body-list" id="sidebar-body-list" aria-label="Planets and Sun"></nav>
      <div class="sidebar-footer">
        <button type="button" class="btn btn-ghost btn-sm full-width" data-action="overview">
          ${d("overview",15)}
          <span>Solar System Overview</span>
        </button>
      </div>
    `,this.listEl=this.container.querySelector("#sidebar-body-list"),this.searchInput=this.container.querySelector("#planet-search-input"),this._renderList()}_renderList(){const e=this.searchQuery.trim().toLowerCase(),t=k.filter(s=>!e||s.name.toLowerCase().includes(e)||s.classification.toLowerCase().includes(e));if(t.length===0){this.listEl.innerHTML=`
        <div class="empty-search">
          No celestial body matches "${h(this.searchQuery)}".
        </div>
      `;return}this.listEl.innerHTML=t.map(s=>{const i=s.id===this.selectedId,o=s.isStar?"Center · G2V Star":`${u(s.real.distanceAU,2)} AU · ${s.real.orbitalPeriodDays<730?`${Math.round(s.real.orbitalPeriodDays)} d`:`${u(s.real.orbitalPeriodDays/365.256,1)} yr`}`;return`
          <button
            type="button"
            class="body-list-item${i?" active":""}"
            data-body-id="${s.id}"
            aria-current="${i?"true":"false"}"
          >
            <span class="body-swatch" style="--swatch:${s.colorHex};"></span>
            <span class="body-item-info">
              <span class="body-item-name">${h(s.name)}</span>
              <span class="body-item-meta">${h(o)}</span>
            </span>
            <span class="body-item-arrow">${d("chevronRight",14)}</span>
          </button>
        `}).join("")}_bindEvents(){this.searchInput.addEventListener("input",e=>{this.searchQuery=e.target.value,this._renderList()}),this.searchInput.addEventListener("keydown",e=>{if(e.key==="Enter"){const t=this.listEl.querySelector(".body-list-item");t&&this.callbacks.onSelect&&(this.callbacks.onSelect(t.dataset.bodyId,!0),this.searchInput.blur())}}),this.container.addEventListener("click",e=>{const t=e.target.closest(".body-list-item");if(t&&this.callbacks.onSelect){this.callbacks.onSelect(t.dataset.bodyId,!0),window.innerWidth<=960&&this.setMobileOpen(!1);return}const s=e.target.closest("[data-action]");if(!s)return;const i=s.dataset.action;i==="toggle-sidebar"?this.toggleCollapsed():i==="overview"&&this.callbacks.onOverview&&(this.callbacks.onOverview(),window.innerWidth<=960&&this.setMobileOpen(!1))})}setSelected(e){this.selectedId=e||null,this._renderList()}toggleCollapsed(){if(window.innerWidth<=960){this.setMobileOpen(!this.container.classList.contains("mobile-open"));return}this.collapsed=!this.collapsed,this.container.classList.toggle("collapsed",this.collapsed)}setMobileOpen(e){this.container.classList.toggle("mobile-open",!!e)}}const As=[{label:"1 d/s",value:1},{label:"12 d/s",value:12},{label:"60 d/s",value:60},{label:"1 yr/s",value:365}];class Ls{constructor(e,t,s,i){this.topBarEl=e,this.simToolbarEl=t,this.settingsEl=s,this.callbacks=i||{},this.settingsOpen=!1,this.isFullscreen=!1,this._datePickerFocused=!1,this._renderTopBar(),this._renderSimToolbar(),this._renderSettingsPopover(),this._bindEvents()}_renderTopBar(){this.topBarEl.innerHTML=`
      <div class="top-bar-left">
        <button
          type="button"
          class="icon-btn"
          data-action="toggle-menu"
          title="Toggle navigation menu"
          aria-label="Toggle celestial bodies navigation"
        >
          ${d("menu",18)}
        </button>
        <button type="button" class="brand-mark" data-action="overview" title="Return to Solar System overview">
          <span class="brand-orb" aria-hidden="true"></span>
          <span class="brand-name">SOLARIS <strong>3D</strong></span>
        </button>
      </div>

      <nav class="top-nav-pills" aria-label="Primary modules">
        <button type="button" class="nav-pill" data-action="open-learn" title="Astronomy Learning Center (10 interactive lessons)">
          ${d("book",15)}
          <span>Learn</span>
        </button>
        <button type="button" class="nav-pill" data-action="open-compare" title="Compare scientific planetary metrics">
          ${d("compare",15)}
          <span>Compare</span>
        </button>
        <button type="button" class="nav-pill" data-action="open-quiz" title="Interactive Astronomy Quiz">
          ${d("quiz",15)}
          <span>Quiz</span>
        </button>
      </nav>

      <div class="top-bar-right">
        <button
          type="button"
          class="icon-btn"
          data-action="overview"
          title="Solar System Overview"
          aria-label="Reset camera to Solar System overview"
        >
          ${d("overview",17)}
        </button>
        <button
          type="button"
          class="icon-btn"
          id="settings-toggle-btn"
          data-action="toggle-settings"
          title="Simulation & Visual Settings"
          aria-label="Simulation settings"
          aria-expanded="false"
        >
          ${d("settings",17)}
        </button>
        <button
          type="button"
          class="icon-btn"
          data-action="open-shortcuts"
          title="Keyboard Shortcuts"
          aria-label="View keyboard shortcuts"
        >
          ${d("keyboard",17)}
        </button>
        <button
          type="button"
          class="icon-btn"
          id="fullscreen-btn"
          data-action="toggle-fullscreen"
          title="Toggle Fullscreen (F)"
          aria-label="Toggle fullscreen"
        >
          ${d("fullscreen",17)}
        </button>
      </div>
    `,this.fullscreenBtn=this.topBarEl.querySelector("#fullscreen-btn"),this.settingsToggleBtn=this.topBarEl.querySelector("#settings-toggle-btn")}_renderSimToolbar(){this.simToolbarEl.innerHTML=`
      <div class="sim-controls-group">
        <button
          type="button"
          class="sim-btn"
          id="reverse-dir-btn"
          data-action="toggle-direction"
          title="Reverse / Forward orbital time (B)"
          aria-label="Reverse orbital time direction"
          aria-pressed="false"
        >
          ${d("rewind",15)}
        </button>
        <button
          type="button"
          class="sim-btn sim-btn-primary"
          id="play-pause-btn"
          data-action="toggle-play"
          title="Play / Pause simulation (Space)"
          aria-label="Pause simulation"
        >
          ${d("pause",16)}
        </button>
        <button
          type="button"
          class="sim-btn"
          data-action="step-forward"
          title="Step forward 1 day"
          aria-label="Step forward one day"
        >
          ${d("stepForward",15)}
        </button>
        <button
          type="button"
          class="sim-btn"
          data-action="reset-sim"
          title="Reset simulation to J2000.0 epoch (R)"
          aria-label="Reset simulation"
        >
          ${d("reset",15)}
        </button>
      </div>

      <div class="sim-divider" aria-hidden="true"></div>

      <div class="sim-speed-group">
        <div class="speed-header">
          <span class="speed-caption">Speed <span id="dir-badge" class="dir-badge hidden">REV</span></span>
          <span class="speed-value tabular-nums" id="speed-readout">12 days/s</span>
        </div>
        <div class="speed-slider-row">
          <input
            type="range"
            id="speed-slider"
            class="range-slider"
            min="0"
            max="100"
            step="0.5"
            value="58"
            aria-label="Simulation speed"
          />
          <div class="speed-presets">
            ${As.map(e=>`<button type="button" class="preset-chip" data-speed="${e.value}">${e.label}</button>`).join("")}
          </div>
        </div>
      </div>

      <div class="sim-divider" aria-hidden="true"></div>

      <div class="sim-toggles-group">
        <button
          type="button"
          class="sim-toggle active"
          id="toggle-orbits-btn"
          data-action="toggle-orbits"
          title="Show or hide Keplerian orbital paths"
          aria-pressed="true"
        >
          ${d("orbit",15)}
          <span>Orbits</span>
        </button>
        <button
          type="button"
          class="sim-toggle active"
          id="toggle-labels-btn"
          data-action="toggle-labels"
          title="Show or hide planet labels"
          aria-pressed="true"
        >
          ${d("tag",15)}
          <span>Labels</span>
        </button>
      </div>

      <div class="sim-divider sim-date-divider" aria-hidden="true"></div>

      <div class="sim-epoch-group">
        <div class="sim-epoch-readout" title="Click date to jump to any year (1900–2199)">
          <div class="epoch-top-row">
            <span class="epoch-label">EPHEMERIS</span>
            <button
              type="button"
              class="today-chip"
              data-action="jump-today"
              title="Jump to today’s live planetary positions (T)"
            >
              Today
            </button>
          </div>
          <label class="epoch-date-picker-wrap">
            <span class="epoch-date tabular-nums" id="sim-date-readout">Jan 01, 2000</span>
            <input
              type="date"
              id="sim-date-input"
              class="epoch-date-input"
              min="1900-01-01"
              max="2199-12-31"
              value="2000-01-01"
              aria-label="Jump simulation to a specific date"
            />
          </label>
        </div>
      </div>
    `,this.reverseBtn=this.simToolbarEl.querySelector("#reverse-dir-btn"),this.dirBadge=this.simToolbarEl.querySelector("#dir-badge"),this.playPauseBtn=this.simToolbarEl.querySelector("#play-pause-btn"),this.speedSlider=this.simToolbarEl.querySelector("#speed-slider"),this.speedReadout=this.simToolbarEl.querySelector("#speed-readout"),this.dateReadout=this.simToolbarEl.querySelector("#sim-date-readout"),this.dateInput=this.simToolbarEl.querySelector("#sim-date-input"),this.toggleOrbitsBtn=this.simToolbarEl.querySelector("#toggle-orbits-btn"),this.toggleLabelsBtn=this.simToolbarEl.querySelector("#toggle-labels-btn")}_renderSettingsPopover(){this.settingsEl.innerHTML=`
      <div class="popover-header">
        <h3>Visualization Settings</h3>
        <button type="button" class="icon-btn" data-action="close-settings" aria-label="Close settings">
          ${d("close",15)}
        </button>
      </div>
      <div class="popover-body">
        <label class="setting-row">
          <div>
            <span class="setting-name">Orbital Paths &amp; Apsides</span>
            <span class="setting-desc">Keplerian ellipses + perihelion/aphelion markers</span>
          </div>
          <input type="checkbox" id="set-orbits" class="toggle-switch" checked />
        </label>

        <label class="setting-row">
          <div>
            <span class="setting-name">Planet Labels</span>
            <span class="setting-desc">Show interactive 3D body markers</span>
          </div>
          <input type="checkbox" id="set-labels" class="toggle-switch" checked />
        </label>

        <label class="setting-row">
          <div>
            <span class="setting-name">Main Asteroid Belt</span>
            <span class="setting-desc">1,200 instanced bodies between Mars &amp; Jupiter</span>
          </div>
          <input type="checkbox" id="set-belt" class="toggle-switch" checked />
        </label>

        <label class="setting-row">
          <div>
            <span class="setting-name">Major Moons</span>
            <span class="setting-desc">Earth’s Moon, Galilean moons &amp; Titan</span>
          </div>
          <input type="checkbox" id="set-moon" class="toggle-switch" checked />
        </label>

        <label class="setting-row">
          <div>
            <span class="setting-name">Axial Tilt Poles</span>
            <span class="setting-desc">Visualize rotational spin axes &amp; obliquity</span>
          </div>
          <input type="checkbox" id="set-axial" class="toggle-switch" />
        </label>

        <div class="setting-slider-block">
          <div class="setting-slider-top">
            <span class="setting-name">Planet Visual Size</span>
            <span class="tabular-nums setting-val" id="set-scale-val">1.0×</span>
          </div>
          <input
            type="range"
            id="set-scale"
            class="range-slider"
            min="0.6"
            max="1.8"
            step="0.1"
            value="1.0"
            aria-label="Planet visual scale multiplier"
          />
          <span class="setting-desc">Artistic visualization adjustment; does not alter scientific data.</span>
        </div>
      </div>
    `,this.setOrbitsInput=this.settingsEl.querySelector("#set-orbits"),this.setLabelsInput=this.settingsEl.querySelector("#set-labels"),this.setBeltInput=this.settingsEl.querySelector("#set-belt"),this.setAxialInput=this.settingsEl.querySelector("#set-axial"),this.setMoonInput=this.settingsEl.querySelector("#set-moon"),this.setScaleInput=this.settingsEl.querySelector("#set-scale"),this.setScaleVal=this.settingsEl.querySelector("#set-scale-val")}_sliderToSpeed(e){const t=Number(e)/100,s=.1*Math.pow(3650,t);return s<2?Number(s.toFixed(1)):Math.round(s)}_speedToSlider(e){const t=Math.max(.1,Math.min(365,e));return Math.log(t/.1)/Math.log(3650)*100}_bindEvents(){const e=t=>{switch(t){case"toggle-menu":this.callbacks.onToggleSidebar?.();break;case"overview":this.callbacks.onOverview?.();break;case"open-learn":this.callbacks.onOpenLearn?.();break;case"open-compare":this.callbacks.onOpenCompare?.();break;case"open-quiz":this.callbacks.onOpenQuiz?.();break;case"open-shortcuts":this.callbacks.onOpenShortcuts?.();break;case"toggle-fullscreen":this.callbacks.onToggleFullscreen?.();break;case"toggle-settings":this.toggleSettings();break;case"close-settings":this.closeSettings();break;case"toggle-play":this.callbacks.onTogglePlay?.();break;case"toggle-direction":this.callbacks.onToggleDirection?.();break;case"step-forward":this.callbacks.onStepDays?.();break;case"reset-sim":this.callbacks.onResetSim?.();break;case"jump-today":this.callbacks.onJumpToday?.();break;case"toggle-orbits":this.callbacks.onToggleOrbits?.();break;case"toggle-labels":this.callbacks.onToggleLabels?.();break}};this.topBarEl.addEventListener("click",t=>{const s=t.target.closest("[data-action]");s&&e(s.dataset.action)}),this.simToolbarEl.addEventListener("click",t=>{const s=t.target.closest("[data-speed]");if(s){this.callbacks.onSetSpeed?.(Number(s.dataset.speed));return}const i=t.target.closest("[data-action]");i&&e(i.dataset.action)}),this.speedSlider.addEventListener("input",t=>{const s=this._sliderToSpeed(t.target.value);this.callbacks.onSetSpeed?.(s)}),this.dateInput.addEventListener("focus",()=>{this._datePickerFocused=!0}),this.dateInput.addEventListener("blur",()=>{this._datePickerFocused=!1}),this.dateInput.addEventListener("change",t=>{t.target.value&&this.callbacks.onSetDateISO?.(t.target.value)}),this.settingsEl.addEventListener("click",t=>{const s=t.target.closest("[data-action]");s&&e(s.dataset.action)}),this.setOrbitsInput.addEventListener("change",t=>{this.callbacks.onSetOrbits?.(t.target.checked)}),this.setLabelsInput.addEventListener("change",t=>{this.callbacks.onSetLabels?.(t.target.checked)}),this.setBeltInput.addEventListener("change",t=>{this.callbacks.onSetAsteroidBelt?.(t.target.checked)}),this.setAxialInput.addEventListener("change",t=>{this.callbacks.onSetAxialTilt?.(t.target.checked)}),this.setMoonInput.addEventListener("change",t=>{this.callbacks.onSetMoon?.(t.target.checked)}),this.setScaleInput.addEventListener("input",t=>{const s=Number(t.target.value);this.setScaleVal.textContent=`${s.toFixed(1)}×`,this.callbacks.onSetPlanetScale?.(s)}),document.addEventListener("pointerdown",t=>{this.settingsOpen&&!this.settingsEl.contains(t.target)&&!this.settingsToggleBtn.contains(t.target)&&this.closeSettings()})}toggleSettings(){this.settingsOpen=!this.settingsOpen,this.settingsEl.classList.toggle("hidden",!this.settingsOpen),this.settingsToggleBtn.setAttribute("aria-expanded",String(this.settingsOpen)),this.settingsToggleBtn.classList.toggle("active",this.settingsOpen)}closeSettings(){this.settingsOpen&&(this.settingsOpen=!1,this.settingsEl.classList.add("hidden"),this.settingsToggleBtn.setAttribute("aria-expanded","false"),this.settingsToggleBtn.classList.remove("active"))}syncState(e){this.playPauseBtn.innerHTML=d(e.isPlaying?"pause":"play",16),this.playPauseBtn.setAttribute("aria-label",e.isPlaying?"Pause simulation":"Play simulation");const t=e.timeDirection<0;this.reverseBtn.classList.toggle("active-warn",t),this.reverseBtn.setAttribute("aria-pressed",String(t)),this.reverseBtn.title=t?"Running in reverse — click to resume forward (B)":"Reverse orbital time (B)",this.dirBadge.classList.toggle("hidden",!t);const s=t?"−":"";this.speedReadout.textContent=`${s}${rs(e.daysPerSecond)}`,this.speedSlider.value=String(this._speedToSlider(e.daysPerSecond)),this.simToolbarEl.querySelectorAll(".preset-chip").forEach(i=>{const o=Number(i.dataset.speed);i.classList.toggle("active",Math.abs(o-e.daysPerSecond)<.25)}),this.toggleOrbitsBtn.classList.toggle("active",e.showOrbits),this.toggleOrbitsBtn.setAttribute("aria-pressed",String(e.showOrbits)),this.toggleLabelsBtn.classList.toggle("active",e.showLabels),this.toggleLabelsBtn.setAttribute("aria-pressed",String(e.showLabels)),this.setOrbitsInput.checked=e.showOrbits,this.setLabelsInput.checked=e.showLabels,this.setBeltInput.checked=e.showAsteroidBelt,this.setAxialInput.checked=e.showAxialTilt,this.setMoonInput.checked=e.showMoon,this.setScaleInput.value=String(e.planetScaleMultiplier),this.setScaleVal.textContent=`${e.planetScaleMultiplier.toFixed(1)}×`}updateDate(e){this.dateReadout.textContent=ts(e),this._datePickerFocused||(this.dateInput.value=ss(e))}setFullscreenState(e){this.isFullscreen=e,this.fullscreenBtn.innerHTML=d(e?"exitFullscreen":"fullscreen",17),this.fullscreenBtn.title=e?"Exit Fullscreen (F)":"Toggle Fullscreen (F)"}}class Is{constructor(e,t){this.container=e,this.callbacks=t||{},this.currentBodyId=null,this.isFocused=!1,this.liveDistanceEl=null,this.liveSpeedEl=null,this._bindEvents()}_bindEvents(){this.container.addEventListener("click",e=>{const t=e.target.closest("[data-action]");if(!t)return;const s=t.dataset.action;s==="close-details"?this.callbacks.onClose?.():s==="focus-body"&&this.currentBodyId?this.callbacks.onFocus?.(this.currentBodyId):s==="overview"?this.callbacks.onOverview?.():s==="compare-body"&&this.currentBodyId&&this.callbacks.onCompare?.(this.currentBodyId)})}show(e,t=!1){const s=O.get(e);if(!s){this.hide();return}this.currentBodyId=e,this.isFocused=t,this.container.classList.remove("hidden");const i=s.real,o=!s.isStar,r=ls(i.avgTempC),n=o?`${u(i.distanceMillionKm,1)} million km`:"Gravitational Center";this.container.innerHTML=`
      <div class="details-header">
        <div class="details-title-wrap">
          <div class="details-badge-row">
            <span class="body-dot-lg" style="background:${s.colorHex}"></span>
            <span class="details-class">${h(s.classification)}</span>
          </div>
          <h2 class="details-name">${h(s.name)}</h2>
        </div>
        <button
          type="button"
          class="icon-btn"
          data-action="close-details"
          title="Close panel (Esc)"
          aria-label="Close planet details"
        >
          ${d("close",16)}
        </button>
      </div>

      <p class="details-tagline">${h(s.tagline)}</p>

      <div class="details-actions">
        <button type="button" class="btn btn-primary btn-sm" data-action="focus-body">
          ${d("focus",15)}
          <span>${t?"Re-Center Camera":"Focus Camera"}</span>
        </button>
        <button type="button" class="btn btn-secondary btn-sm" data-action="overview">
          ${d("overview",15)}
          <span>Overview</span>
        </button>
        ${o?`<button type="button" class="btn btn-ghost btn-sm" data-action="compare-body" title="Compare ${h(s.name)} with other planets">
                ${d("compare",15)}
               </button>`:""}
      </div>

      ${o?`
        <div class="telemetry-strip">
          <div class="telemetry-cell">
            <span class="telemetry-label">Live Solar Distance</span>
            <span class="telemetry-val tabular-nums" id="live-dist-au">${u(i.distanceAU,3)} <small>AU</small></span>
          </div>
          <div class="telemetry-cell">
            <span class="telemetry-label">Live Orbital Speed</span>
            <span class="telemetry-val tabular-nums" id="live-speed-kms">— <small>km/s</small></span>
          </div>
        </div>
      `:""}

      <div class="details-scroll">
        <section class="details-section">
          <h3 class="section-heading">Physical &amp; Orbital Metrics</h3>
          <div class="metrics-grid">
            <div class="metric-card">
              <span class="metric-label">Diameter</span>
              <span class="metric-value tabular-nums">${u(i.diameterKm,0)}</span>
              <span class="metric-unit">km</span>
            </div>
            <div class="metric-card">
              <span class="metric-label">Mass</span>
              <span class="metric-value tabular-nums">${i.massDisplay}</span>
              <span class="metric-unit">kg (${u(i.earthMasses,i.earthMasses>=10?1:3)} M⊕)</span>
            </div>
            <div class="metric-card">
              <span class="metric-label">Gravity</span>
              <span class="metric-value tabular-nums">${u(i.gravityMs2,2)}</span>
              <span class="metric-unit">m/s²</span>
            </div>
            <div class="metric-card">
              <span class="metric-label">Avg. Temperature</span>
              <span class="metric-value tabular-nums">${i.avgTempC>0?`+${i.avgTempC}`:i.avgTempC} °C</span>
              <span class="metric-unit">${u(r,0)} K</span>
            </div>
            <div class="metric-card metric-wide">
              <span class="metric-label">Mean Distance from Sun</span>
              <span class="metric-value tabular-nums">${o?`${u(i.distanceAU,3)} AU`:"0 AU"}</span>
              <span class="metric-unit">${h(n)}${o?` · Perihelion ${u(i.perihelionMillionKm,1)}M / Aphelion ${u(i.aphelionMillionKm,1)}M km`:""}</span>
            </div>
            <div class="metric-card metric-wide">
              <span class="metric-label">Orbital Period (Revolution)</span>
              <span class="metric-value tabular-nums">${o?h(os(i.orbitalPeriodDays)):"—"}</span>
              ${s.orbit?`<span class="metric-unit">Eccentricity e = ${s.orbit.eccentricity} · Inclination ${s.orbit.inclinationDeg}°</span>`:'<span class="metric-unit">Orbits Milky Way galactic core every ~230 million years</span>'}
            </div>
            <div class="metric-card">
              <span class="metric-label">Rotation Period</span>
              <span class="metric-value tabular-nums">${h(ns(i.rotationPeriodHours,i.isRetrograde))}</span>
              <span class="metric-unit">Axial Tilt: ${i.axialTiltDeg}°</span>
            </div>
            <div class="metric-card">
              <span class="metric-label">Known Moons</span>
              <span class="metric-value tabular-nums">${u(i.moons,0)}</span>
              <span class="metric-unit">${h(i.moonsNote||(i.moons===0?"No natural satellites":"Confirmed by NASA/IAU"))}</span>
            </div>
          </div>
          ${i.tempNote?`<p class="metric-footnote">${h(i.tempNote)}</p>`:""}
        </section>

        <section class="details-section">
          <h3 class="section-heading">Atmospheric Composition</h3>
          ${i.atmosphereNote?`<p class="metric-footnote" style="margin-bottom:8px;">${h(i.atmosphereNote)}</p>`:""}
          <div class="atmo-bar" aria-label="Atmospheric composition breakdown">
            ${i.atmosphere.map(l=>`<div class="atmo-seg" style="width:${Math.max(l.pct,2)}%;background:${l.color};" title="${h(l.gas)}: ${l.pct}%"></div>`).join("")}
          </div>
          <ul class="atmo-legend">
            ${i.atmosphere.map(l=>`
              <li>
                <span class="atmo-dot" style="background:${l.color}"></span>
                <span class="atmo-gas">${h(l.gas)}</span>
                <span class="atmo-pct tabular-nums">${l.pct}%</span>
              </li>`).join("")}
          </ul>
        </section>

        <section class="details-section">
          <h3 class="section-heading">Key Scientific Facts</h3>
          <ul class="facts-list">
            ${s.facts.map(l=>`<li>${h(l)}</li>`).join("")}
          </ul>
        </section>

        <p class="scale-footnote">
          Source: NASA Planetary Fact Sheet &amp; JPL J2000.0 elements. 3D sizes and distances use artistic scaling for interactive navigation.
        </p>
      </div>
    `,this.liveDistanceEl=this.container.querySelector("#live-dist-au"),this.liveSpeedEl=this.container.querySelector("#live-speed-kms")}updateLiveTelemetry(e){!e||!this.liveDistanceEl||!this.liveSpeedEl||(this.liveDistanceEl.innerHTML=`${u(e.distanceAU,3)} <small>AU</small>`,this.liveSpeedEl.innerHTML=`${u(e.speedKmS,2)} <small>km/s</small>`)}hide(){this.currentBodyId=null,this.isFocused=!1,this.liveDistanceEl=null,this.liveSpeedEl=null,this.container.classList.add("hidden")}isOpen(){return this.currentBodyId!==null}}const C=[{id:"solar-system-overview",number:1,title:"What is the solar system?",category:"Foundations",readTime:"3 min",summary:"A gravitationally bound planetary system centered on the Sun, encompassing eight major planets, dwarf planets, moons, asteroids, and comets.",explanation:["The Solar System is our cosmic neighborhood—a vast family of celestial bodies held together by the gravitational pull of a single G2V main-sequence star: the Sun. Containing 99.86% of the entire system’s mass, the Sun governs the trajectories of everything orbiting around it.","Orbiting the Sun in the same counter-clockwise direction (when viewed from above Earth’s North Pole) are eight major planets: four compact rocky terrestrial planets in the inner system (Mercury, Venus, Earth, Mars) and four massive giant planets in the outer system (gas giants Jupiter and Saturn, plus ice giants Uranus and Neptune).","Beyond the major planets, the Solar System includes hundreds of natural satellites (moons), the Asteroid Belt between Mars and Jupiter, the icy Kuiper Belt beyond Neptune (home to dwarf planet Pluto), and the distant spherical Oort Cloud extending tens of thousands of Astronomical Units into space."],concepts:[{term:"Astronomical Unit (AU)",detail:"The average distance from Earth to the Sun—approximately 149.6 million km—used as a standard yardstick across the Solar System."},{term:"Ecliptic Plane",detail:"The flat disk-like plane defined by Earth’s orbit around the Sun; all eight planets orbit within a few degrees of this plane."},{term:"Scale Reality",detail:"Space is overwhelmingly empty: Neptune orbits 30 AU away—nearly 4.5 billion km from the Sun—requiring over 4 hours for sunlight to arrive."}],examples:["NASA’s Voyager 1 spacecraft, launched in 1977 and traveling at ~17 km/s, took 35 years just to cross the heliopause into interstellar space.","Even light, moving at 299,792 km/s, takes 8 minutes 20 seconds to reach Earth and 5.5 hours to reach Pluto."],diagramSvg:`
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Solar System Architecture Diagram">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <circle cx="32" cy="75" r="22" fill="#fbbf24" opacity="0.92"/>
        <circle cx="32" cy="75" r="30" fill="#fbbf24" opacity="0.16"/>
        <line x1="60" y1="75" x2="405" y2="75" stroke="#1e293b" stroke-dasharray="3 4"/>
        <!-- Inner Terrestrial -->
        <circle cx="76" cy="75" r="3" fill="#a8a29e"/>
        <circle cx="96" cy="75" r="4.5" fill="#e5c17d"/>
        <circle cx="118" cy="75" r="4.8" fill="#38bdf8"/>
        <circle cx="140" cy="75" r="3.6" fill="#e07a5f"/>
        <!-- Asteroid belt band -->
        <rect x="155" y="42" width="22" height="66" rx="4" fill="#64748b" opacity="0.14"/>
        <text x="166" y="34" fill="#94a3b8" font-size="8.5" text-anchor="middle">Asteroid Belt</text>
        <!-- Outer Giants -->
        <circle cx="215" cy="75" r="14" fill="#d9a472"/>
        <ellipse cx="272" cy="75" rx="22" ry="6" fill="none" stroke="#e3cc96" stroke-width="2.2" transform="rotate(-14 272 75)"/>
        <circle cx="272" cy="75" r="11" fill="#e3cc96"/>
        <circle cx="332" cy="75" r="7.5" fill="#7dd3fc"/>
        <circle cx="378" cy="75" r="7.2" fill="#3b82f6"/>
        <text x="108" y="128" fill="#38bdf8" font-size="9.5" text-anchor="middle">Inner Terrestrial (0.39–1.52 AU)</text>
        <text x="295" y="128" fill="#fbbf24" font-size="9.5" text-anchor="middle">Outer Giants (5.2–30.0 AU)</text>
      </svg>
    `,demo:{label:"Explore Full Solar System Overview",bannerText:"Demo: Complete Solar System — Observe the inner rocky planets and outer giants orbiting near the ecliptic plane.",action:{type:"overview",speed:18,showOrbits:!0,showLabels:!0,showAxialTilt:!1}},check:{question:"Roughly what percentage of the entire Solar System’s mass is contained in the Sun?",options:["About 52%","About 78%","About 99.86%","About 35%"],correctIndex:2,feedback:"The Sun accounts for 99.86% of the Solar System’s total mass, while Jupiter holds most of the remaining 0.14%."}},{id:"solar-system-formation",number:2,title:"How did the solar system form?",category:"Origins",readTime:"4 min",summary:"Born ~4.6 billion years ago from the gravitational collapse of a rotating interstellar cloud of gas and dust—the solar nebula.",explanation:["Roughly 4.6 billion years ago, a dense region within a giant molecular cloud of hydrogen, helium, and heavier dust grains began collapsing under its own gravity—likely nudged by shockwaves from a nearby supernova explosion.","As the cloud contracted, conservation of angular momentum caused it to spin faster and flatten into a rotating protoplanetary disk—much like pizza dough spinning flat. At the hot, dense center, pressure and temperature soared until hydrogen fusion ignited, forming the young Sun.",'Within the cooler disk, microscopic dust grains collided and stuck together (accretion) to form kilometer-wide planetesimals, which merged into protoplanets. Close to the hot Sun, only refractory rocks and metals could condense, building the terrestrial planets. Beyond the "frost line," abundant water, ammonia, and methane ices let massive cores grow quickly enough to capture huge envelopes of hydrogen and helium, creating the giant planets.'],concepts:[{term:"Conservation of Angular Momentum",detail:"Explains why the collapsing cloud flattened into a disk and why all eight planets orbit in the same direction and nearly the same plane."},{term:"The Frost Line (~2.7 AU)",detail:"The distance from the young Sun beyond which temperatures dropped low enough for volatile ices to freeze solid, fueling giant planet growth."},{term:"Accretion",detail:"The gradual buildup of planets from microscopic dust to pebbles, planetesimals, and planetary embryos via gravity and collisions."}],examples:["Astronomers using the ALMA radio telescope have directly photographed concentric protoplanetary disks around young stars like HL Tauri, catching newborn planets carving gaps in dust disks right now.","Radiometric dating of ancient chondrite meteorites gives the Solar System’s precise age: 4.568 billion years."],diagramSvg:`
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Nebular Hypothesis Formation Stages">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <!-- Stage 1 -->
        <circle cx="65" cy="68" r="32" fill="#38bdf8" opacity="0.14"/>
        <circle cx="65" cy="68" r="18" fill="#38bdf8" opacity="0.24"/>
        <text x="65" y="122" fill="#cbd5e1" font-size="9" text-anchor="middle">1. Nebula Collapse</text>
        <!-- Arrow -->
        <path d="M108 68 L132 68" stroke="#64748b" stroke-width="1.5" marker-end="url(#arr)"/>
        <!-- Stage 2 -->
        <ellipse cx="210" cy="68" rx="56" ry="14" fill="#fbbf24" opacity="0.18" stroke="#fbbf24" stroke-opacity="0.5"/>
        <circle cx="210" cy="68" r="11" fill="#fbbf24"/>
        <text x="210" y="122" fill="#cbd5e1" font-size="9" text-anchor="middle">2. Protoplanetary Disk</text>
        <!-- Stage 3 -->
        <ellipse cx="348" cy="68" rx="54" ry="16" fill="none" stroke="#38bdf8" stroke-opacity="0.45"/>
        <ellipse cx="348" cy="68" rx="32" ry="9" fill="none" stroke="#38bdf8" stroke-opacity="0.5"/>
        <circle cx="348" cy="68" r="8" fill="#fbbf24"/>
        <circle cx="380" cy="68" r="3" fill="#38bdf8"/>
        <circle cx="300" cy="74" r="5" fill="#d9a472"/>
        <text x="348" y="122" fill="#cbd5e1" font-size="9" text-anchor="middle">3. Coplanar Planets</text>
      </svg>
    `,demo:{label:"Inspect Coplanar Ecliptic Disk in 3D",bannerText:"Demo: Ecliptic Edge-On View — Notice how all eight planets orbit nearly in one flat plane left over from the solar nebula.",action:{type:"view",position:[0,14,185],target:[0,0,0],speed:25,showOrbits:!0,showLabels:!0}},check:{question:"Why do all eight planets orbit the Sun in the same direction and nearly the same flat plane?",options:["Solar wind pushed them into alignment recently","They formed inside a single rotating, flattened protoplanetary disk","Jupiter’s magnetic field forces all orbits to stay flat","Random coincidence after planets were captured from deep space"],correctIndex:1,feedback:"Planets inherited the shared orbital direction and flat plane of the rotating protoplanetary disk from which they accreted."}},{id:"gravity-fundamentals",number:3,title:"What is gravity?",category:"Physics",readTime:"3 min",summary:"The universal attractive force between any two objects with mass—and in Einstein’s relativity, the curvature of spacetime itself.",explanation:["Gravity is the fundamental force that draws every object with mass toward every other object with mass. Isaac Newton expressed its strength in 1687 with the Law of Universal Gravitation: the force increases proportionally with the product of two masses and weakens rapidly with the square of the distance between them (F = G·m₁·m₂ / r²).","Double the distance between a planet and the Sun, and the Sun’s gravitational pull drops to one-fourth its strength. Because the Sun is 333,000 times more massive than Earth, its gravitational field dominates the Solar System out to over a light-year.","In 1915, Albert Einstein deepened our understanding with General Relativity, showing that mass and energy curve the fabric of spacetime. Planets follow the straightest possible paths (geodesics) through the curved spacetime created by the Sun."],concepts:[{term:"Inverse-Square Law",detail:"Gravitational pull scales as 1/r². Neptune at 30 AU feels 1/900th the solar gravitational acceleration that Earth experiences at 1 AU."},{term:"Surface Gravity vs. Mass",detail:"A planet’s surface gravity depends on both mass and radius (g = G·M / R²). Saturn is 95× Earth’s mass, yet because it is huge and low-density, its cloud-top gravity (10.44 m/s²) is nearly identical to Earth’s (9.81 m/s²)."},{term:"Mutual Attraction",detail:"Planets pull back on the Sun too, making the Sun wobble slightly around the Solar System’s shared center of mass (barycenter)."}],examples:["Astronomers discover exoplanets around distant stars by measuring the tiny gravitational wobble those planets induce on their host stars.","On Mars (g = 3.71 m/s²), a 70 kg astronaut has the same mass as on Earth, but weighs only ~38% as much."],diagramSvg:`
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Gravity Inverse Square Law Diagram">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <circle cx="70" cy="75" r="24" fill="#fbbf24"/>
        <circle cx="70" cy="75" r="46" fill="none" stroke="#fbbf24" stroke-opacity="0.22" stroke-dasharray="3 3"/>
        <circle cx="70" cy="75" r="88" fill="none" stroke="#fbbf24" stroke-opacity="0.14" stroke-dasharray="3 3"/>
        <circle cx="170" cy="75" r="7" fill="#38bdf8"/>
        <line x1="160" y1="75" x2="108" y2="75" stroke="#38bdf8" stroke-width="2.5"/>
        <polygon points="102,75 112,70 112,80" fill="#38bdf8"/>
        <text x="170" y="54" fill="#e2e8f0" font-size="9.5" text-anchor="middle">1r → Force = F</text>
        <circle cx="310" cy="75" r="7" fill="#60a5fa"/>
        <line x1="300" y1="75" x2="275" y2="75" stroke="#60a5fa" stroke-width="1.5"/>
        <polygon points="270,75 278,71 278,79" fill="#60a5fa"/>
        <text x="310" y="54" fill="#e2e8f0" font-size="9.5" text-anchor="middle">2r → Force = F / 4</text>
        <text x="210" y="130" fill="#94a3b8" font-size="9.5" text-anchor="middle">Newton’s Inverse-Square Law: F = G · (m₁ · m₂) / r²</text>
      </svg>
    `,demo:{label:"Focus on the Sun’s Gravitational Anchor",bannerText:"Demo: The Sun — Containing 99.86% of the Solar System’s mass, its gravity bends every planetary trajectory into a bound orbit.",action:{type:"focus",bodyId:"sun",speed:12,showOrbits:!0,showLabels:!0}},check:{question:"If a planet moved to twice its original distance from the Sun, how would the Sun’s gravitational pull on it change?",options:["It would become half as strong","It would become one-fourth as strong","It would stay the same","It would become twice as strong"],correctIndex:1,feedback:"Because gravity follows an inverse-square law (1/r²), doubling the distance reduces gravitational force to 1/(2²) = 1/4."}},{id:"why-planets-orbit",number:4,title:"Why do planets orbit the Sun?",category:"Orbital Mechanics",readTime:"3 min",summary:"An orbit is a continuous balance between a planet’s sideways forward inertia and the Sun’s inward gravitational pull—perpetual free-fall that always misses.",explanation:['A common misconception is that there is "no gravity" in space, or that planets need rockets to stay up. In reality, planets are constantly falling toward the Sun under strong gravity—while simultaneously moving sideways at tens of thousands of kilometers per hour.',"According to Newton’s First Law (inertia), without the Sun’s gravity a moving planet would shoot off into deep space in a straight line. Gravity continuously curves that straight-line path inward. At the right orbital velocity, the curve of the planet’s fall matches the curve of its orbit around the Sun.","Because gravity is much stronger near the Sun, inner planets must move dramatically faster to stay in orbit: Mercury races at an average of 47.4 km/s, Earth travels at 29.8 km/s, while distant Neptune glides at just 5.4 km/s."],concepts:[{term:"Tangential Velocity vs. Centripetal Gravity",detail:"Forward momentum tries to carry a planet straight ahead; solar gravity pulls perpendicular toward the Sun, bending motion into a closed ellipse."},{term:"Orbital Speed Decreases with Distance",detail:"For near-circular orbits, v ≈ √(GM / r). Closer planets orbit much faster than outer planets."},{term:"Vacuum of Space",detail:"With virtually zero atmospheric drag in interplanetary space, planets retain their orbital energy for billions of years."}],examples:["The International Space Station experiences ~89% of Earth’s surface gravity, yet astronauts float because the station is falling around Earth at 7.66 km/s.","Mercury completes over 4 full orbits in the time Earth takes to finish one."],diagramSvg:`
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Orbital Velocity and Gravity Balance">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <circle cx="150" cy="82" r="16" fill="#fbbf24"/>
        <ellipse cx="195" cy="82" rx="115" ry="52" fill="none" stroke="#38bdf8" stroke-opacity="0.45" stroke-dasharray="4 4"/>
        <circle cx="285" cy="50" r="7" fill="#38bdf8"/>
        <!-- Velocity arrow (tangent) -->
        <line x1="285" y1="50" x2="228" y2="25" stroke="#34d399" stroke-width="2.2"/>
        <polygon points="222,22 233,22 229,31" fill="#34d399"/>
        <text x="278" y="22" fill="#34d399" font-size="9">Forward Velocity (Inertia)</text>
        <!-- Gravity arrow (inward) -->
        <line x1="285" y1="50" x2="215" y2="68" stroke="#f59e0b" stroke-width="2.2"/>
        <polygon points="208,70 218,63 220,72" fill="#f59e0b"/>
        <text x="298" y="75" fill="#f59e0b" font-size="9">Solar Gravity</text>
        <text x="210" y="143" fill="#94a3b8" font-size="9" text-anchor="middle">Resultant curved path = Stable Orbit</text>
      </svg>
    `,demo:{label:"Compare Inner vs. Outer Orbital Speeds",bannerText:"Demo: Inner Solar System Velocity — Watch Mercury race rapidly inside while Mars moves more slowly farther from the Sun.",action:{type:"view",position:[0,72,24],target:[0,0,0],speed:24,showOrbits:!0,showLabels:!0}},check:{question:"Why does Mercury orbit the Sun much faster than Neptune?",options:["Mercury has more mass than Neptune","The Sun’s gravitational pull is much stronger closer to the Sun, requiring higher speed to stay in orbit","Mercury’s rings push it forward","Neptune is slowed down by thick space air"],correctIndex:1,feedback:"Closer to the Sun, gravity is vastly stronger, so Mercury must travel at ~47.4 km/s to balance that inward pull, compared to Neptune’s 5.4 km/s."}},{id:"planetary-rotation",number:5,title:"What is planetary rotation?",category:"Planetary Motion",readTime:"3 min",summary:"The spinning of a planet around its own internal axis, creating the cycle of day and night and shaping atmospheric wind bands.",explanation:["Planetary rotation is a planet’s spin around an imaginary line passing through its North and South Poles—its rotational axis. As a planet turns, different regions rotate into sunlight (day) and out into shadow (night).","Rotation periods vary dramatically across the Solar System. Massive Jupiter spins once in just 9 hours 55 minutes, whipping its clouds into stretched bands and bulging its equator outward. By contrast, Venus takes 243 Earth days to complete a single rotation—longer than its own year!","While most planets spin counter-clockwise (prograde) when viewed from above the ecliptic North Pole, two worlds break the rule: Venus rotates slowly backwards (retrograde, axial tilt 177.4°), and Uranus rolls on its side with an extreme 97.8° tilt—both likely scarred by colossal impacts during the Solar System’s youth."],concepts:[{term:"Sidereal vs. Solar Day",detail:"A sidereal day measures one exact 360° spin relative to distant stars (23h 56m on Earth); a solar day (24h 00m) is slightly longer because Earth also moves along its orbit."},{term:"Prograde vs. Retrograde Spin",detail:"Six planets spin prograde (west-to-east). Venus and Uranus exhibit retrograde rotation."},{term:"Coriolis Effect",detail:"Fast rotation deflects moving air currents into rotating cyclones and banded jet streams, vividly seen on Earth, Jupiter, and Saturn."}],examples:["Earth’s equator moves at ~1,670 km/h as it rotates, giving rockets launched near the equator an extra eastward boost into orbit.","Because Mercury is in a 3:2 spin-orbit resonance, a single solar day (sunrise to sunrise) on Mercury lasts 176 Earth days—two full Mercurian years!"],diagramSvg:`
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Planetary Rotation and Day-Night Terminator">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <!-- Sunlight rays from left -->
        <line x1="20" y1="45" x2="115" y2="45" stroke="#fbbf24" stroke-width="1.5" opacity="0.6"/>
        <line x1="20" y1="75" x2="115" y2="75" stroke="#fbbf24" stroke-width="1.5" opacity="0.6"/>
        <line x1="20" y1="105" x2="115" y2="105" stroke="#fbbf24" stroke-width="1.5" opacity="0.6"/>
        <text x="58" y="28" fill="#fbbf24" font-size="9" text-anchor="middle">Sunlight</text>
        <!-- Planet split day/night -->
        <circle cx="210" cy="75" r="38" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.5"/>
        <path d="M210 37 A38 38 0 0 0 210 113 Z" fill="#38bdf8" opacity="0.55"/>
        <!-- Tilted Axis -->
        <line x1="228" y1="22" x2="192" y2="128" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="3 2"/>
        <text x="234" y="24" fill="#38bdf8" font-size="9">North Pole Axis</text>
        <text x="165" y="79" fill="#f8fafc" font-size="9" text-anchor="middle">DAY</text>
        <text x="255" y="79" fill="#94a3b8" font-size="9" text-anchor="middle">NIGHT</text>
        <text x="342" y="72" fill="#cbd5e1" font-size="9" text-anchor="middle">Day-Night</text>
        <text x="342" y="85" fill="#cbd5e1" font-size="9" text-anchor="middle">Terminator</text>
      </svg>
    `,demo:{label:"Observe Jupiter’s Rapid Axial Rotation",bannerText:"Demo: Planetary Rotation — Watch Jupiter spin rapidly around its axis (only 9.93 hours per full rotation!).",action:{type:"focus",bodyId:"jupiter",speed:2.5,showOrbits:!0,showLabels:!1,showAxialTilt:!0}},check:{question:"Which planet in our Solar System rotates the fastest on its axis?",options:["Mercury","Earth","Jupiter","Neptune"],correctIndex:2,feedback:"Despite being the largest planet, Jupiter completes a full rotation in just 9 hours and 55 minutes."}},{id:"planetary-revolution",number:6,title:"What is planetary revolution?",category:"Planetary Motion",readTime:"3 min",summary:"The complete orbital journey of a planet around the Sun, defining the length of its year according to Kepler’s Third Law.",explanation:["While rotation is spinning in place (creating days), revolution is traveling around the Sun along a closed orbital track (creating years). Earth takes 365.256 days to complete one sidereal revolution—the extra quarter-day is why we add a leap day every four years.","Johannes Kepler discovered a remarkable mathematical harmony linking orbital distance and revolution time, known as Kepler’s Third Law: the square of a planet’s orbital period (P²) is proportional to the cube of its semi-major axis (a³).","Because outer planets both travel vastly longer paths and move much more slowly under weaker solar gravity, their years stretch enormously: Mars takes 1.88 Earth years, Saturn takes 29.5 years, and Neptune takes nearly 165 Earth years to circle the Sun once."],concepts:[{term:"Kepler’s Third Law (P² = a³)",detail:"When period P is in Earth years and semi-major axis a is in AU, P² = a³ holds accurately for every planet around the Sun."},{term:"Synodic vs. Sidereal Period",detail:"Sidereal period is one true 360° orbit relative to the stars; synodic period is the time between successive planetary alignments (oppositions) as seen from Earth."}],examples:["Check Kepler’s Third Law for Jupiter: a = 5.20 AU → a³ ≈ 140.6; √140.6 ≈ 11.86 Earth years—matching Jupiter’s measured orbital period!","Neptune was discovered in 1846 and didn’t complete its very first full revolution since discovery until July 2011."],diagramSvg:`
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Kepler Third Law Period vs Distance">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <text x="20" y="24" fill="#94a3b8" font-size="9">Orbital Period (Earth Years)</text>
        <rect x="28" y="102" width="32" height="14" rx="2" fill="#a8a29e"/>
        <text x="44" y="132" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Mer</text>
        <text x="44" y="96" fill="#94a3b8" font-size="8" text-anchor="middle">0.24y</text>
        <rect x="82" y="96" width="32" height="20" rx="2" fill="#38bdf8"/>
        <text x="98" y="132" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Earth</text>
        <text x="98" y="90" fill="#94a3b8" font-size="8" text-anchor="middle">1.0y</text>
        <rect x="136" y="88" width="32" height="28" rx="2" fill="#e07a5f"/>
        <text x="152" y="132" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Mars</text>
        <text x="152" y="82" fill="#94a3b8" font-size="8" text-anchor="middle">1.88y</text>
        <rect x="194" y="68" width="32" height="48" rx="2" fill="#d9a472"/>
        <text x="210" y="132" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Jup</text>
        <text x="210" y="62" fill="#94a3b8" font-size="8" text-anchor="middle">11.9y</text>
        <rect x="252" y="54" width="32" height="62" rx="2" fill="#e3cc96"/>
        <text x="268" y="132" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Sat</text>
        <text x="268" y="48" fill="#94a3b8" font-size="8" text-anchor="middle">29.5y</text>
        <rect x="310" y="38" width="32" height="78" rx="2" fill="#7dd3fc"/>
        <text x="326" y="132" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Ura</text>
        <text x="326" y="32" fill="#94a3b8" font-size="8" text-anchor="middle">84.0y</text>
        <rect x="366" y="24" width="32" height="92" rx="2" fill="#3b82f6"/>
        <text x="382" y="132" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Nep</text>
        <text x="382" y="19" fill="#94a3b8" font-size="8" text-anchor="middle">164.8y</text>
      </svg>
    `,demo:{label:"Run High-Speed Revolution Time-Lapse",bannerText:"Demo: Planetary Revolution (120 days/sec) — Compare rapid inner revolutions against slow multi-decade outer orbits.",action:{type:"view",position:[0,145,165],target:[0,0,0],speed:120,showOrbits:!0,showLabels:!0}},check:{question:"According to Kepler’s Third Law (P² = a³), what is the orbital period of a hypothetical planet orbiting at 4 AU from the Sun?",options:["4 Earth years","8 Earth years","16 Earth years","64 Earth years"],correctIndex:1,feedback:"a³ = 4³ = 64, and P = √64 = 8 Earth years!"}},{id:"elliptical-orbits",number:7,title:"What are elliptical orbits?",category:"Orbital Mechanics",readTime:"4 min",summary:"Planets do not move in perfect circles—they trace ellipses with the Sun offset at one focus, speeding up near perihelion and slowing down at aphelion.",explanation:["For centuries, astronomers assumed celestial orbits had to be perfect circles. In 1609, using Tycho Brahe’s meticulous observations of Mars, Johannes Kepler proved otherwise: every planet orbits in an ellipse with the Sun located at one of its two focal points (Kepler’s First Law).","The shape of an ellipse is measured by its eccentricity (e), ranging from 0 (a perfect circle) toward 1 (highly elongated). Venus’s orbit is nearly circular (e = 0.0068), Earth’s is gently elliptical (e = 0.0167), while Mars (e = 0.0934) and especially Mercury (e = 0.2056) visibly pull closer and farther from the Sun.","Under Kepler’s Second Law (equal areas in equal times), a planet accelerates as it swings through perihelion (closest approach to the Sun) and decelerates as it climbs out to aphelion (farthest point), conserving angular momentum."],concepts:[{term:"Eccentricity (e)",detail:"Measures orbital elongation. At e = 0.2056, Mercury’s distance from the Sun swings from 46.0 million km at perihelion to 69.8 million km at aphelion—a 52% difference!"},{term:"Perihelion & Aphelion",detail:"Perihelion is the closest point to the Sun (maximum orbital speed); aphelion is the farthest point (minimum orbital speed)."},{term:"Kepler’s Second Law",detail:"An imaginary line connecting a planet to the Sun sweeps out equal areas during equal intervals of time."}],examples:["Halley’s Comet follows an extreme ellipse (e = 0.967), diving inside Venus’s orbit before coasting beyond Neptune for 75 years.","Select Mercury in Solaris 3D and watch its live Orbital Speed readout accelerate near perihelion (~59 km/s) and slow near aphelion (~39 km/s)."],diagramSvg:`
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Elliptical Orbit Focus Perihelion Aphelion">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <ellipse cx="210" cy="75" rx="145" ry="52" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
        <!-- Sun at left focus -->
        <circle cx="135" cy="75" r="14" fill="#fbbf24"/>
        <text x="135" y="104" fill="#fbbf24" font-size="8.5" text-anchor="middle">Sun (Focus 1)</text>
        <!-- Empty focus -->
        <circle cx="285" cy="75" r="2.5" fill="#64748b"/>
        <text x="285" y="92" fill="#64748b" font-size="8" text-anchor="middle">Empty Focus 2</text>
        <!-- Perihelion -->
        <circle cx="65" cy="75" r="5" fill="#34d399"/>
        <text x="65" y="57" fill="#34d399" font-size="8.5" text-anchor="middle">Perihelion</text>
        <text x="65" y="100" fill="#94a3b8" font-size="7.5" text-anchor="middle">(Fastest)</text>
        <!-- Aphelion -->
        <circle cx="355" cy="75" r="5" fill="#f97316"/>
        <text x="355" y="57" fill="#f97316" font-size="8.5" text-anchor="middle">Aphelion</text>
        <text x="355" y="100" fill="#94a3b8" font-size="7.5" text-anchor="middle">(Slowest)</text>
      </svg>
    `,demo:{label:"Inspect Mercury’s Eccentric Ellipse from Above",bannerText:"Demo: Elliptical Orbits — Look closely at Mercury’s orbit from directly overhead: notice the Sun sits noticeably off-center!",action:{type:"view",position:[0,58,.5],target:[0,0,0],speed:15,showOrbits:!0,showLabels:!0,selectBodyId:"mercury"}},check:{question:"At which point in an elliptical orbit does a planet move the fastest?",options:["At aphelion (farthest from the Sun)","At perihelion (closest to the Sun)","Halfway between perihelion and aphelion","Planets always move at a constant speed"],correctIndex:1,feedback:"By Kepler’s Second Law (conservation of angular momentum), a planet reaches maximum orbital velocity at perihelion."}},{id:"earth-seasons",number:8,title:"Why does Earth experience seasons?",category:"Earth & Sky",readTime:"3 min",summary:"Seasons are caused by Earth’s 23.44° axial tilt maintaining a constant orientation in space as Earth revolves around the Sun—not by distance from the Sun.",explanation:["One of astronomy’s most persistent myths is that summer happens because Earth moves closer to the Sun. In fact, Earth reaches perihelion (closest approach) in early January—during Northern Hemisphere winter! Earth’s orbital eccentricity (0.0167) is far too small to drive our seasons.","Instead, Earth’s rotational axis is tilted 23.44° relative to its orbital plane, and it stays pointed toward the same spot in the sky (near Polaris, the North Star) throughout the entire year.","Around June 21 (June Solstice), the Northern Hemisphere leans toward the Sun: sunlight strikes at a steeper, more concentrated angle and daylight lasts longer, creating northern summer (and southern winter). Six months later around December 21, the Southern Hemisphere tilts toward the Sun, flipping the seasons."],concepts:[{term:"Angle of Insolation",detail:"Direct overhead sunlight concentrates solar energy onto a small surface area; angled winter sunlight spreads the same energy over a much wider area, delivering less heat per square meter."},{term:"Solstices & Equinoxes",detail:"Solstices mark maximum hemisphere tilt toward/away from the Sun; equinoxes (March & September) occur when neither pole tilts toward the Sun, giving ~12 hours of daylight worldwide."},{term:"Comparative Planetary Seasons",detail:"Uranus (97.8° tilt) endures extreme 42-year polar summers and winters, while Mercury (0.03° tilt) experiences virtually no seasons at all."}],examples:["When it is midsummer in New York or Tokyo (July), it is midwinter in Sydney and Buenos Aires.",'Above the Arctic Circle (66.6° N), Earth’s tilt produces 24-hour "Midnight Sun" around the June solstice and polar night in December.'],diagramSvg:`
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Earth Axial Tilt and Seasons">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <circle cx="210" cy="75" r="18" fill="#fbbf24"/>
        <ellipse cx="210" cy="75" rx="138" ry="36" fill="none" stroke="#38bdf8" stroke-opacity="0.35"/>
        <!-- Left Earth (June: North tilted right toward Sun) -->
        <circle cx="72" cy="75" r="14" fill="#38bdf8" opacity="0.8"/>
        <line x1="81" y1="52" x2="63" y2="98" stroke="#f8fafc" stroke-width="1.8"/>
        <text x="72" y="114" fill="#e2e8f0" font-size="8.5" text-anchor="middle">June Solstice</text>
        <text x="72" y="126" fill="#38bdf8" font-size="7.5" text-anchor="middle">N. Hemisphere Summer</text>
        <!-- Right Earth (Dec: North tilted right away from Sun) -->
        <circle cx="348" cy="75" r="14" fill="#38bdf8" opacity="0.8"/>
        <line x1="357" y1="52" x2="339" y2="98" stroke="#f8fafc" stroke-width="1.8"/>
        <text x="348" y="114" fill="#e2e8f0" font-size="8.5" text-anchor="middle">Dec Solstice</text>
        <text x="348" y="126" fill="#fbbf24" font-size="7.5" text-anchor="middle">S. Hemisphere Summer</text>
        <text x="210" y="25" fill="#94a3b8" font-size="8.5" text-anchor="middle">Axis stays parallel at 23.44° year-round</text>
      </svg>
    `,demo:{label:"Inspect Earth’s 23.44° Axial Tilt in 3D",bannerText:"Demo: Earth’s Axial Tilt — The cyan pole axis stays fixed at 23.44° in space as Earth orbits, shifting sunlight between hemispheres.",action:{type:"focus",bodyId:"earth",speed:8,showOrbits:!0,showLabels:!1,showAxialTilt:!0,showMoon:!1}},check:{question:"What is the primary cause of Earth’s four seasons?",options:["Earth moving significantly closer to the Sun in July","Earth’s 23.44° axial tilt relative to its orbital plane","Variations in the Sun’s nuclear fusion output each quarter","The gravitational pull of the Moon blocking sunlight"],correctIndex:1,feedback:"Earth’s 23.44° axial tilt changes both the angle of incoming sunlight and day length across the year, driving the seasons."}},{id:"solar-lunar-eclipses",number:9,title:"What causes solar and lunar eclipses?",category:"Earth & Sky",readTime:"4 min",summary:"Celestial alignments (syzygy) where either the Moon casts its shadow onto Earth (solar eclipse) or Earth’s shadow falls across the Moon (lunar eclipse).",explanation:["Eclipses happen when the Sun, Earth, and Moon line up along the same straight line. During a Solar Eclipse (occurring only at New Moon), the Moon passes directly between the Sun and Earth, casting a narrow dark umbra shadow onto Earth’s surface. By a stunning cosmic coincidence, the Sun is ~400 times wider than the Moon and also ~400 times farther away, making them appear almost identical in angular size in our sky!",'During a Lunar Eclipse (occurring only at Full Moon), Earth moves directly between the Sun and the Moon, casting Earth’s much wider shadow across the lunar surface. Even during totality, Earth’s atmosphere bends long red wavelengths of sunset light onto the Moon, giving it a coppery "Blood Moon" glow.','Why don’t eclipses happen every single month? Because the Moon’s orbit is tilted about 5.14° relative to Earth’s ecliptic plane! Most months, the Moon passes slightly above or below the Sun-Earth line. Eclipses occur only during "eclipse seasons" roughly twice a year when New or Full Moon coincides with the orbital crossing points (lunar nodes).'],concepts:[{term:"Umbra & Penumbra",detail:"The umbra is the dark central shadow cone producing total eclipses; the wider penumbra produces partial eclipses."},{term:"5.14° Lunar Orbital Tilt",detail:"Explains why eclipses happen 2 to 5 times per year rather than at every New Moon and Full Moon."},{term:"Annular vs. Total Solar Eclipse",detail:'Because the Moon’s orbit is slightly elliptical, when a solar eclipse happens near lunar apogee the Moon looks slightly smaller than the Sun, leaving a bright "ring of fire."'}],examples:["A total solar eclipse path of totality is typically only 100–200 km wide and lasts a few minutes at any given location, whereas a total lunar eclipse is visible from the entire night side of Earth for over an hour.","Because the Moon is slowly receding from Earth by ~3.8 cm per year due to tidal friction, total solar eclipses will eventually disappear ~600 million years in the future."],diagramSvg:`
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Solar and Lunar Eclipse Geometry">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <!-- Top row: Solar Eclipse -->
        <text x="14" y="24" fill="#38bdf8" font-size="9" font-weight="600">Solar Eclipse (New Moon)</text>
        <circle cx="52" cy="48" r="14" fill="#fbbf24"/>
        <polygon points="186,43 266,46 266,50 186,53" fill="#0f172a" stroke="#64748b" stroke-width="0.6"/>
        <circle cx="186" cy="48" r="5" fill="#cbd5e1"/>
        <circle cx="276" cy="48" r="11" fill="#38bdf8"/>
        <text x="342" y="51" fill="#94a3b8" font-size="8.5">Moon shadows Earth</text>
        <!-- Bottom row: Lunar Eclipse -->
        <text x="14" y="92" fill="#f97316" font-size="9" font-weight="600">Lunar Eclipse (Full Moon)</text>
        <circle cx="52" cy="118" r="14" fill="#fbbf24"/>
        <polygon points="186,107 290,113 290,123 186,129" fill="#450a0a" opacity="0.7" stroke="#f97316" stroke-width="0.6"/>
        <circle cx="186" cy="118" r="11" fill="#38bdf8"/>
        <circle cx="272" cy="118" r="5" fill="#ea580c"/>
        <text x="342" y="121" fill="#94a3b8" font-size="8.5">Earth shadows Moon</text>
      </svg>
    `,demo:{label:"Observe Earth–Moon Tilted Orbit in 3D",bannerText:"Demo: Earth & Moon System — Notice the Moon’s 5.14° inclined orbit as it revolves around Earth every 27.3 days.",action:{type:"focus",bodyId:"earth",speed:4,showOrbits:!0,showLabels:!1,showAxialTilt:!1,showMoon:!0}},check:{question:"Why do solar and lunar eclipses not occur every single month?",options:["The Moon orbits Earth only twice a year","The Moon’s orbit is tilted about 5.14° relative to Earth’s orbital plane","Earth’s shadow is too small to reach the Moon","The Sun turns off its outer corona periodically"],correctIndex:1,feedback:"Because of its 5.14° orbital tilt, the Moon usually passes slightly north or south of the Earth–Sun plane except near orbital nodes."}},{id:"terrestrial-vs-giants",number:10,title:"What is the difference between terrestrial planets and gas/ice giants?",category:"Comparative Planetology",readTime:"4 min",summary:"Inner terrestrial worlds are small, dense, rocky planets with solid surfaces; outer gas and ice giants are colossal, low-density worlds dominated by deep fluid envelopes, rings, and rich moon systems.",explanation:["The eight planets divide sharply across the Asteroid Belt into two major architectural families shaped by where they formed relative to the protoplanetary frost line.","Terrestrial Planets (Mercury, Venus, Earth, Mars) formed in the warm inner Solar System from high-melting-point silicates and iron-nickel metals. They are relatively small, dense (3.9–5.5 g/cm³), possess solid rocky crusts, rotate slowly, have thin or secondary atmospheres, zero rings, and very few moons (3 combined across all four worlds).",'Giant Planets formed beyond the frost line where abundant ices enabled massive cores. Gas Giants (Jupiter, Saturn) are dominated by immense envelopes of hydrogen and helium compressed into metallic liquid deep inside. Ice Giants (Uranus, Neptune) contain smaller hydrogen-helium shells over thick, high-pressure mantles of hot water, ammonia, and methane "ices." All four giants lack solid surfaces, spin rapidly, host ring systems, and command dozens of moons.'],concepts:[{term:"Density Contrast",detail:"Earth’s bulk density is 5.51 g/cm³ (iron core + silicate mantle), whereas Saturn’s is just 0.69 g/cm³—less dense than liquid water."},{term:"Gas Giants vs. Ice Giants",detail:'Jupiter and Saturn are >85% hydrogen/helium by mass; Uranus and Neptune are ~65–80% heavier "icy" volatiles (H₂O, NH₃, CH₄) under extreme pressure.'},{term:"Moons & Rings",detail:"The 4 inner planets have 3 moons total and 0 rings; the 4 outer giants host over 280 confirmed moons and all four possess planetary ring systems."}],examples:["You could line up roughly 11 Earths side-by-side across the diameter of Jupiter.","Methane in the atmospheres of ice giants Uranus and Neptune absorbs red sunlight, producing their signature cyan and deep azure colors."],diagramSvg:`
      <svg viewBox="0 0 420 150" class="lesson-svg" aria-label="Terrestrial vs Gas Giant vs Ice Giant">
        <rect width="420" height="150" rx="8" fill="#070d1c"/>
        <!-- Terrestrial -->
        <rect x="14" y="16" width="122" height="118" rx="8" fill="#0f172a" stroke="#1e293b"/>
        <circle cx="75" cy="54" r="14" fill="#38bdf8"/>
        <text x="75" y="88" fill="#e2e8f0" font-size="9.5" font-weight="600" text-anchor="middle">Terrestrial</text>
        <text x="75" y="103" fill="#94a3b8" font-size="8" text-anchor="middle">Rock &amp; Metal Core</text>
        <text x="75" y="116" fill="#94a3b8" font-size="8" text-anchor="middle">High Density · 0–2 Moons</text>
        <!-- Gas Giant -->
        <rect x="149" y="16" width="122" height="118" rx="8" fill="#0f172a" stroke="#1e293b"/>
        <circle cx="210" cy="54" r="24" fill="#d9a472"/>
        <text x="210" y="92" fill="#e2e8f0" font-size="9.5" font-weight="600" text-anchor="middle">Gas Giants</text>
        <text x="210" y="106" fill="#94a3b8" font-size="8" text-anchor="middle">Hydrogen &amp; Helium</text>
        <text x="210" y="119" fill="#94a3b8" font-size="8" text-anchor="middle">Fast Spin · Rings · 95–146 Moons</text>
        <!-- Ice Giant -->
        <rect x="284" y="16" width="122" height="118" rx="8" fill="#0f172a" stroke="#1e293b"/>
        <circle cx="345" cy="54" r="19" fill="#3b82f6"/>
        <text x="345" y="92" fill="#e2e8f0" font-size="9.5" font-weight="600" text-anchor="middle">Ice Giants</text>
        <text x="345" y="106" fill="#94a3b8" font-size="8" text-anchor="middle">Water, Ammonia, Methane</text>
        <text x="345" y="119" fill="#94a3b8" font-size="8" text-anchor="middle">Coldest · Faint Rings</text>
      </svg>
    `,demo:{label:"Compare Saturn’s Ring System Close-Up",bannerText:"Demo: Outer Gas Giant — Inspect Saturn’s massive banded atmosphere and intricate water-ice ring system.",action:{type:"focus",bodyId:"saturn",speed:12,showOrbits:!0,showLabels:!1,showAxialTilt:!1}},check:{question:"What distinguishes ice giants (Uranus and Neptune) from gas giants (Jupiter and Saturn)?",options:["Ice giants have solid frozen water oceans you can walk on","Most of an ice giant’s mass consists of dense water, ammonia, and methane fluids rather than primarily hydrogen and helium","Ice giants orbit closer to the Sun than Mars","Gas giants have no moons while ice giants have rings"],correctIndex:1,feedback:'While Jupiter and Saturn are overwhelmingly hydrogen and helium, Uranus and Neptune are dominated by heavier volatile "ices" (water, ammonia, methane) beneath thin H/He atmospheres.'}}];class Os{constructor(e){this.callbacks=e||{},this.activeLessonIndex=0,this.completedIds=new Set,this.answers=new Map,this.container=null}mount(e,t=null){if(this.container=e,t){const s=C.findIndex(i=>i.id===t);s>=0&&(this.activeLessonIndex=s)}this._render(),this._bindEvents()}_render(){if(!this.container)return;const e=C[this.activeLessonIndex],t=this.answers.get(e.id),s=t!==void 0,i=t===e.check.correctIndex;this.container.innerHTML=`
      <div class="modal-header">
        <div class="modal-title-group">
          <span class="modal-kicker">Astronomy Learning Center</span>
          <h2 id="modal-title" class="modal-title">Interactive Curriculum (${this.completedIds.size}/${C.length} Completed)</h2>
        </div>
        <button type="button" class="icon-btn" data-modal-close aria-label="Close Learning Center">
          ${d("close",18)}
        </button>
      </div>

      <div class="learning-layout">
        <nav class="lesson-nav" aria-label="Astronomy lessons">
          ${C.map((o,r)=>{const n=r===this.activeLessonIndex,l=this.completedIds.has(o.id);return`
              <button
                type="button"
                class="lesson-nav-item${n?" active":""}${l?" completed":""}"
                data-lesson-idx="${r}"
                aria-current="${n?"page":"false"}"
              >
                <span class="lesson-num">${String(o.number).padStart(2,"0")}</span>
                <span class="lesson-nav-text">
                  <span class="lesson-nav-title">${h(o.title)}</span>
                  <span class="lesson-nav-cat">${h(o.category)} · ${o.readTime}</span>
                </span>
                ${l?`<span class="lesson-done-icon">${d("check",14)}</span>`:""}
              </button>
            `}).join("")}
        </nav>

        <article class="lesson-reader">
          <div class="lesson-meta-bar">
            <span class="pill-badge">${h(e.category)}</span>
            <span class="lesson-read-time">Lesson ${e.number} of ${C.length} · ${e.readTime} read</span>
          </div>

          <h3 class="lesson-heading">${h(e.title)}</h3>
          <p class="lesson-summary">${h(e.summary)}</p>

          <div class="lesson-visual-card">
            ${e.diagramSvg}
            <div class="lesson-demo-bar">
              <div class="lesson-demo-info">
                <span class="demo-tag">Interactive 3D Demonstration</span>
                <span class="demo-desc">${h(e.demo.label)}</span>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-launch-demo="${e.id}">
                ${d("sparkles",15)}
                <span>Launch 3D Demo</span>
              </button>
            </div>
          </div>

          <div class="lesson-prose">
            ${e.explanation.map(o=>`<p>${h(o)}</p>`).join("")}
          </div>

          <section class="lesson-subblock">
            <h4>Important Scientific Concepts</h4>
            <div class="concepts-grid">
              ${e.concepts.map(o=>`
                <div class="concept-card">
                  <strong>${h(o.term)}</strong>
                  <p>${h(o.detail)}</p>
                </div>`).join("")}
            </div>
          </section>

          <section class="lesson-subblock">
            <h4>Real-World Examples</h4>
            <ul class="examples-list">
              ${e.examples.map(o=>`<li>${h(o)}</li>`).join("")}
            </ul>
          </section>

          <section class="knowledge-check-card">
            <div class="kc-header">
              <span class="kc-badge">Knowledge Check</span>
              ${s?`<span class="kc-status ${i?"ok":"err"}">${i?"Correct":"Review Answer"}</span>`:""}
            </div>
            <p class="kc-question">${h(e.check.question)}</p>
            <div class="kc-options">
              ${e.check.options.map((o,r)=>{let n="kc-option";return s&&(r===e.check.correctIndex?n+=" correct":r===t&&(n+=" incorrect")),`
                    <button
                      type="button"
                      class="${n}"
                      data-kc-option="${r}"
                      ${s?"disabled":""}
                    >
                      <span class="kc-letter">${String.fromCharCode(65+r)}</span>
                      <span>${h(o)}</span>
                    </button>
                  `}).join("")}
            </div>
            ${s?`<div class="kc-feedback ${i?"ok":"err"}">
                    ${d(i?"check":"info",16)}
                    <span>${h(e.check.feedback)}</span>
                   </div>`:""}
          </section>

          <div class="lesson-footer-nav">
            <button
              type="button"
              class="btn btn-secondary btn-sm"
              data-lesson-step="-1"
              ${this.activeLessonIndex===0?"disabled":""}
            >
              ${d("chevronLeft",15)}
              <span>Previous Lesson</span>
            </button>
            <button
              type="button"
              class="btn btn-primary btn-sm"
              data-lesson-step="1"
              ${this.activeLessonIndex===C.length-1?"disabled":""}
            >
              <span>Next Lesson</span>
              ${d("chevronRight",15)}
            </button>
          </div>
        </article>
      </div>
    `}_bindEvents(){this.container&&(this.container.onclick=e=>{if(e.target.closest("[data-modal-close]")){this.callbacks.onClose?.();return}const s=e.target.closest("[data-lesson-idx]");if(s){this.activeLessonIndex=Number(s.dataset.lessonIdx),this._render(),this.container.querySelector(".lesson-reader")?.scrollTo({top:0,behavior:"smooth"});return}const i=e.target.closest("[data-lesson-step]");if(i){const n=this.activeLessonIndex+Number(i.dataset.lessonStep);n>=0&&n<C.length&&(this.activeLessonIndex=n,this._render(),this.container.querySelector(".lesson-reader")?.scrollTo({top:0,behavior:"smooth"}));return}const o=e.target.closest("[data-kc-option]");if(o){const n=C[this.activeLessonIndex],l=Number(o.dataset.kcOption);this.answers.set(n.id,l),this.completedIds.add(n.id),this._render();return}const r=e.target.closest("[data-launch-demo]");if(r){const n=C.find(l=>l.id===r.dataset.launchDemo);n&&this.callbacks.onLaunchDemo?.(n)}})}}const j=[{key:"diameterKm",label:"Diameter",unit:"km",getValue:a=>a.real.diameterKm,format:a=>u(a,0),supportsLog:!0},{key:"mass10e24Kg",label:"Mass",unit:"× 10²⁴ kg",getValue:a=>a.real.mass10e24Kg,format:a=>u(a,a<10?3:1),supportsLog:!0},{key:"gravityMs2",label:"Surface / 1-bar Gravity",unit:"m/s²",getValue:a=>a.real.gravityMs2,format:a=>u(a,2),supportsLog:!1},{key:"avgTempC",label:"Average Temperature",unit:"°C",getValue:a=>a.real.avgTempC,format:a=>a>0?`+${a}`:String(a),supportsLog:!1,allowNegative:!0},{key:"distanceAU",label:"Distance from Sun",unit:"AU",subValue:a=>`${u(a.real.distanceMillionKm,1)}M km`,getValue:a=>a.real.distanceAU,format:a=>u(a,3),supportsLog:!0},{key:"orbitalPeriodDays",label:"Orbital Period",unit:"Earth days",subValue:a=>`${u(a.real.orbitalPeriodDays/365.256,2)} yr`,getValue:a=>a.real.orbitalPeriodDays,format:a=>u(a,a<1e3?2:0),supportsLog:!0},{key:"rotationPeriodHours",label:"Rotation Period",unit:"hours",subValue:a=>a.real.isRetrograde?"Retrograde":"Prograde",getValue:a=>Math.abs(a.real.rotationPeriodHours),format:(a,e)=>`${u(a,2)}${e.real.isRetrograde?" (R)":""}`,supportsLog:!0},{key:"moons",label:"Known Moons",unit:"count",getValue:a=>a.real.moons,format:a=>u(a,0),supportsLog:!1}];class $s{constructor(e){this.callbacks=e||{},this.selectedIds=["earth","mars","jupiter"],this.chartMetricKey="diameterKm",this.useLogScale=!1,this.container=null}mount(e,t=null){this.container=e,t&&O.has(t)&&!O.get(t).isStar&&(this.selectedIds.includes(t)||(this.selectedIds=[t,"earth","jupiter"].filter((s,i,o)=>o.indexOf(s)===i).slice(0,3))),this._render(),this._bindEvents()}_togglePlanet(e){const t=this.selectedIds.indexOf(e);if(t>=0){if(this.selectedIds.length<=2)return;this.selectedIds.splice(t,1)}else this.selectedIds.length>=4&&this.selectedIds.shift(),this.selectedIds.push(e);this._render()}_computeBarWidth(e,t,s,i){if(i.allowNegative){const o=Math.max(0,e+230),r=Math.max(s+230,1);return Math.max(6,o/r*100)}if(e<=0)return 3;if(this.useLogScale&&i.supportsLog){const o=Math.log10(e+1),r=Math.log10(s+1);return Math.max(5,o/Math.max(r,1e-4)*100)}return Math.max(4,e/Math.max(s,1e-4)*100)}_render(){if(!this.container)return;const e=this.selectedIds.map(n=>O.get(n)).filter(Boolean),t=j.find(n=>n.key===this.chartMetricKey)||j[0],s=e.map(n=>t.getValue(n)),i=Math.max(...s,1),o=Math.min(...s,0),r=Math.max(...e.map(n=>n.real.diameterKm),1);this.container.innerHTML=`
      <div class="modal-header">
        <div class="modal-title-group">
          <span class="modal-kicker">Comparative Planetology</span>
          <h2 id="modal-title" class="modal-title">Planet Comparison</h2>
        </div>
        <button type="button" class="icon-btn" data-modal-close aria-label="Close Planet Comparison">
          ${d("close",18)}
        </button>
      </div>

      <div class="comparison-body">
        <!-- Selector Bar -->
        <div class="compare-selector-block">
          <div class="compare-selector-label">
            <span>Select 2 to 4 planets to compare</span>
            <span class="compare-count tabular-nums">${e.length} / 4 selected</span>
          </div>
          <div class="planet-chip-row">
            ${Bt.map(n=>{const l=this.selectedIds.includes(n.id);return`
                <button
                  type="button"
                  class="planet-chip${l?" selected":""}"
                  data-compare-planet="${n.id}"
                  aria-pressed="${l}"
                >
                  <span class="chip-dot" style="background:${n.colorHex}"></span>
                  <span>${h(n.name)}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        <!-- Visual Proportional Size Preview + Metric Chart -->
        <div class="compare-visual-grid">
          <div class="compare-card">
            <div class="compare-card-head">
              <h3>Relative Diameter Scale</h3>
              <span class="unit-pill">True Ratio (km)</span>
            </div>
            <div class="size-preview-stage">
              ${e.map(n=>{const l=n.real.diameterKm/r,c=Math.max(10,Math.round(l*84));return`
                    <div class="size-preview-item">
                      <div class="size-circle-wrap">
                        <div
                          class="size-circle"
                          style="width:${c}px;height:${c}px;background:radial-gradient(circle at 32% 32%, ${n.colorHex}, ${n.accentHex});"
                          title="${h(n.name)}: ${u(n.real.diameterKm,0)} km"
                        ></div>
                      </div>
                      <span class="size-name">${h(n.name)}</span>
                      <span class="size-val tabular-nums">${u(n.real.diameterKm,0)} <small>km</small></span>
                    </div>
                  `}).join("")}
            </div>
          </div>

          <div class="compare-card">
            <div class="compare-card-head">
              <h3>Visual Metric Chart</h3>
              <div class="chart-controls">
                <select id="compare-metric-select" class="select-input" aria-label="Choose metric to visualize">
                  ${j.map(n=>`<option value="${n.key}"${n.key===t.key?" selected":""}>${h(n.label)} (${h(n.unit)})</option>`).join("")}
                </select>
                ${t.supportsLog?`<button type="button" class="scale-toggle-btn${this.useLogScale?" active":""}" data-toggle-log title="Switch between linear and logarithmic bar scaling">
                        ${this.useLogScale?"Log":"Linear"}
                       </button>`:""}
              </div>
            </div>

            <div class="bar-chart-list">
              ${e.map(n=>{const l=t.getValue(n),c=this._computeBarWidth(l,o,i,t);return`
                    <div class="bar-row">
                      <div class="bar-row-meta">
                        <span class="bar-planet-name">
                          <span class="chip-dot" style="background:${n.colorHex}"></span>
                          ${h(n.name)}
                        </span>
                        <span class="bar-planet-val tabular-nums">
                          <strong>${h(t.format(l,n))}</strong>
                          <span class="unit-text">${h(t.unit)}</span>
                        </span>
                      </div>
                      <div class="bar-track">
                        <div class="bar-fill" style="width:${c.toFixed(1)}%;background:${n.colorHex};"></div>
                      </div>
                    </div>
                  `}).join("")}
            </div>
          </div>
        </div>

        <!-- Structured Side-by-Side Table -->
        <div class="compare-table-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th>Metric</th>
                <th>Unit</th>
                ${e.map(n=>`
                  <th>
                    <span class="th-planet">
                      <span class="chip-dot" style="background:${n.colorHex}"></span>
                      ${h(n.name)}
                    </span>
                  </th>`).join("")}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="td-metric">Classification</td>
                <td class="td-unit">type</td>
                ${e.map(n=>`<td>${h(n.classification)}</td>`).join("")}
              </tr>
              ${j.map(n=>`
                <tr>
                  <td class="td-metric">${h(n.label)}</td>
                  <td class="td-unit">${h(n.unit)}</td>
                  ${e.map(l=>{const c=n.getValue(l),p=n.subValue?`<span class="td-sub">${h(n.subValue(l))}</span>`:"";return`<td class="tabular-nums"><strong>${h(n.format(c,l))}</strong>${p}</td>`}).join("")}
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
        <p class="compare-note">
          Values sourced from NASA Planetary Fact Sheet. "(R)" indicates retrograde rotation; giant planet gravity and temperature are measured at the 1-bar atmospheric pressure level.
        </p>
      </div>
    `}_bindEvents(){this.container&&(this.container.onclick=e=>{if(e.target.closest("[data-modal-close]")){this.callbacks.onClose?.();return}const t=e.target.closest("[data-compare-planet]");if(t){this._togglePlanet(t.dataset.comparePlanet);return}e.target.closest("[data-toggle-log]")&&(this.useLogScale=!this.useLogScale,this._render())},this.container.onchange=e=>{e.target.id==="compare-metric-select"&&(this.chartMetricKey=e.target.value,this._render())})}}const Rs=[{id:"q1",topic:"Planets",question:"Which planet has the hottest average surface temperature in the Solar System?",options:["Mercury","Venus","Mars","Jupiter"],correctIndex:1,explanation:"Although Mercury is closer to the Sun, Venus’s dense 96.5% carbon dioxide atmosphere traps heat via a runaway greenhouse effect, maintaining an average surface temperature of 464 °C."},{id:"q2",topic:"Orbital Mechanics",question:"Which of the eight major planets has the most eccentric (elongated) orbit around the Sun?",options:["Neptune","Venus","Mars","Mercury"],correctIndex:3,explanation:"Mercury has an orbital eccentricity of e = 0.2056 (followed by Mars at e = 0.0934), causing its distance from the Sun to swing from 46.0 million km to 69.8 million km."},{id:"q3",topic:"Gravity",question:"According to Newton’s Law of Universal Gravitation, what happens to the gravitational force between two bodies if the distance between them triples?",options:["It becomes one-third as strong","It becomes one-sixth as strong","It becomes one-ninth as strong","It becomes three times stronger"],correctIndex:2,explanation:"Gravity obeys an inverse-square law (F ∝ 1/r²). Tripling the separation reduces the gravitational attraction to 1 / 3² = 1/9 of its original value."},{id:"q4",topic:"Planetary Motion",question:"Why does a sidereal day on Venus last longer than its orbital year?",options:["Venus orbits the Sun in just 10 hours","Venus rotates very slowly (243 Earth days) while completing an orbit in 224.7 Earth days","Venus is tidally locked so it never rotates at all","Venus has two moons slowing down its revolution"],correctIndex:1,explanation:"Venus spins backwards (retrograde) at a remarkably slow pace of 243.02 Earth days per rotation, while orbiting the Sun in 224.70 Earth days."},{id:"q5",topic:"Orbital Mechanics",question:"What does Kepler’s Second Law tell us about a planet’s speed along an elliptical orbit?",options:["A planet moves at a constant speed at every point on its orbit","A planet moves fastest near aphelion and slowest near perihelion","A planet moves fastest near perihelion and slowest near aphelion","Orbital speed depends only on the planet’s mass, not its distance from the Sun"],correctIndex:2,explanation:"Kepler’s Second Law (equal areas in equal times) means a planet accelerates as it falls closer to the Sun (perihelion) and slows down as it moves farther away (aphelion)."},{id:"q6",topic:"Earth & Sky",question:"When does Earth reach perihelion—its closest point to the Sun each year?",options:["Early January","Late March","Early July","Late September"],correctIndex:0,explanation:"Earth reaches perihelion (~147.1 million km) in early January during Northern Hemisphere winter, proving that axial tilt—not orbital distance—drives Earth’s seasons."},{id:"q7",topic:"Planets",question:"Which planet rotates on its side with an extreme axial tilt of 97.77°?",options:["Saturn","Neptune","Uranus","Venus"],correctIndex:2,explanation:"Uranus’s rotational axis is tilted 97.77° relative to its orbital plane, giving each pole roughly 42 continuous Earth years of sunlight followed by 42 years of darkness."},{id:"q8",topic:"Earth & Sky",question:"During which lunar phase can a Total Solar Eclipse occur?",options:["Full Moon","First Quarter","New Moon","Third Quarter"],correctIndex:2,explanation:"A solar eclipse requires the Moon to pass directly between the Sun and Earth, which can only happen during the New Moon phase near a lunar orbital node."},{id:"q9",topic:"Planets",question:"Which planet has the lowest average bulk density—less than that of liquid water (1.0 g/cm³)?",options:["Jupiter","Saturn","Uranus","Mars"],correctIndex:1,explanation:"Saturn’s mean density is just 0.687 g/cm³ due to its vast envelope of light hydrogen and helium gas."},{id:"q10",topic:"Orbital Mechanics",question:"If an asteroid orbits the Sun with a semi-major axis of 4 AU, what is its orbital period according to Kepler’s Third Law (P² = a³)?",options:["2 Earth years","4 Earth years","8 Earth years","16 Earth years"],correctIndex:2,explanation:"By Kepler’s Third Law, P² = a³ = 4³ = 64, so P = √64 = 8 Earth years."},{id:"q11",topic:"Planets",question:"Which planet was the first to be discovered through mathematical prediction rather than direct sky scanning?",options:["Uranus","Neptune","Saturn","Mercury"],correctIndex:1,explanation:"Urbain Le Verrier and John Couch Adams independently calculated Neptune’s location from gravitational anomalies in Uranus’s orbit, leading directly to its telescopic discovery in 1846."},{id:"q12",topic:"Planetary Motion",question:"Which planet spins the fastest on its axis, completing one rotation in less than 10 hours?",options:["Earth","Mars","Jupiter","Saturn"],correctIndex:2,explanation:"Jupiter completes one rotation in just 9.93 hours—faster than any other planet—giving it a noticeably oblate (equatorially bulged) shape."},{id:"q13",topic:"Planets",question:"What gas in the upper atmospheres of Uranus and Neptune gives them their blue-cyan hues?",options:["Liquid nitrogen","Methane (CH₄)","Sulfuric acid vapor","Iron oxide dust"],correctIndex:1,explanation:"Atmospheric methane strongly absorbs longer red wavelengths of sunlight while scattering shorter blue and cyan wavelengths back into space."},{id:"q14",topic:"Gravity",question:"Why does the Moon remain in orbit around Earth instead of falling straight into Earth’s surface?",options:["Earth’s gravity does not reach as far as the Moon","Solar wind pushes the Moon outward to cancel Earth’s gravity","The Moon has forward tangential velocity so it continuously falls around Earth","Magnetic repulsion keeps the Moon suspended"],correctIndex:2,explanation:"The Moon moves sideways at ~1.02 km/s while constantly falling under Earth’s gravity; the resulting curved free-fall path forms a closed orbit around Earth."},{id:"q15",topic:"Structure",question:"What is the approximate distance of 1 Astronomical Unit (AU)?",options:["384,400 km (Earth to Moon)","149.6 million km (Earth to Sun)","1 light-year (9.46 trillion km)","4.5 billion km (Sun to Neptune)"],correctIndex:1,explanation:"1 Astronomical Unit (AU) is defined as the mean Earth–Sun distance: 149,597,870.7 km (~149.6 million km)."}];class Bs{constructor(e){this.callbacks=e||{},this.container=null,this.resetState()}resetState(){this.questions=[...Rs],this.currentIndex=0,this.score=0,this.selectedOption=null,this.history=[],this.finished=!1}mount(e){this.container=e,this._render(),this._bindEvents()}_getRank(e){return e>=90?{title:"Astrophysicist",note:"Commanding mastery of planetary science and orbital mechanics."}:e>=75?{title:"Mission Specialist",note:"Strong grasp of how gravity and Keplerian orbits govern the Solar System."}:e>=50?{title:"Observatory Cadet",note:"Solid foundation—revisit the Astronomy Learning Center to sharpen key concepts."}:{title:"Stargazer",note:"Great start! Explore the 3D planets and lessons, then try the quiz again."}}_render(){if(!this.container)return;if(this.finished){this._renderResults();return}const e=this.questions[this.currentIndex],t=this.questions.length,s=(this.currentIndex+(this.selectedOption!==null?1:0))/t*100,i=this.selectedOption!==null,o=this.selectedOption===e.correctIndex;this.container.innerHTML=`
      <div class="modal-header">
        <div class="modal-title-group">
          <span class="modal-kicker">Astronomy Quiz · ${h(e.topic)}</span>
          <h2 id="modal-title" class="modal-title">Question ${this.currentIndex+1} of ${t}</h2>
        </div>
        <div class="quiz-header-right">
          <span class="quiz-score-pill tabular-nums">Score: ${this.score} / ${t}</span>
          <button type="button" class="icon-btn" data-modal-close aria-label="Close Astronomy Quiz">
            ${d("close",18)}
          </button>
        </div>
      </div>

      <div class="quiz-body">
        <div class="quiz-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(s)}">
          <div class="quiz-progress-fill" style="width:${s.toFixed(1)}%"></div>
        </div>

        <h3 class="quiz-question-text">${h(e.question)}</h3>

        <div class="quiz-options-list">
          ${e.options.map((r,n)=>{let l="quiz-option-btn",c="";return i&&(n===e.correctIndex?(l+=" correct",c=d("check",16)):n===this.selectedOption&&(l+=" incorrect",c=d("wrong",16))),`
                <button
                  type="button"
                  class="${l}"
                  data-quiz-option="${n}"
                  ${i?"disabled":""}
                >
                  <span class="kc-letter">${String.fromCharCode(65+n)}</span>
                  <span class="quiz-option-text">${h(r)}</span>
                  <span class="quiz-option-icon">${c}</span>
                </button>
              `}).join("")}
        </div>

        ${i?`
          <div class="quiz-feedback ${o?"ok":"err"}">
            <div class="quiz-feedback-title">
              ${d(o?"check":"wrong",17)}
              <strong>${o?"Correct!":"Not quite right"}</strong>
            </div>
            <p>${h(e.explanation)}</p>
          </div>
          <div class="quiz-next-row">
            <button type="button" class="btn btn-primary" data-quiz-next>
              <span>${this.currentIndex===t-1?"View Final Results":"Next Question"}</span>
              ${d("arrowRight",16)}
            </button>
          </div>
        `:'<p class="quiz-hint">Select an answer to check your understanding.</p>'}
      </div>
    `}_renderResults(){const e=this.questions.length,t=Math.round(this.score/e*100),s=this._getRank(t);this.container.innerHTML=`
      <div class="modal-header">
        <div class="modal-title-group">
          <span class="modal-kicker">Astronomy Quiz Complete</span>
          <h2 id="modal-title" class="modal-title">Mission Results</h2>
        </div>
        <button type="button" class="icon-btn" data-modal-close aria-label="Close Astronomy Quiz">
          ${d("close",18)}
        </button>
      </div>

      <div class="quiz-results-body">
        <div class="results-hero">
          <div class="results-score-ring">
            <span class="results-pct tabular-nums">${t}%</span>
            <span class="results-fraction tabular-nums">${this.score} / ${e}</span>
          </div>
          <div class="results-summary">
            <span class="pill-badge">${h(s.title)}</span>
            <h3>${h(s.note)}</h3>
            <div class="results-actions">
              <button type="button" class="btn btn-primary btn-sm" data-quiz-restart>
                ${d("reset",15)}
                <span>Restart Quiz</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm" data-open-learn>
                ${d("book",15)}
                <span>Open Learning Center</span>
              </button>
            </div>
          </div>
        </div>

        <div class="results-review">
          <h4>Question Review</h4>
          <ul class="review-list">
            ${this.history.map((i,o)=>`
              <li class="review-item ${i.isCorrect?"ok":"err"}">
                <div class="review-head">
                  <span class="review-num">#${o+1}</span>
                  <span class="review-q">${h(i.question.question)}</span>
                  <span class="review-status">${d(i.isCorrect?"check":"wrong",16)}</span>
                </div>
                <div class="review-detail">
                  ${i.isCorrect?`<span>Your answer: <strong>${h(i.question.options[i.chosenIndex])}</strong></span>`:`<span>Your answer: <em>${h(i.question.options[i.chosenIndex])}</em> · Correct: <strong>${h(i.question.options[i.question.correctIndex])}</strong></span>`}
                </div>
              </li>`).join("")}
          </ul>
        </div>
      </div>
    `}_bindEvents(){this.container&&(this.container.onclick=e=>{if(e.target.closest("[data-modal-close]")){this.callbacks.onClose?.();return}const t=e.target.closest("[data-quiz-option]");if(t&&this.selectedOption===null){const s=Number(t.dataset.quizOption),i=this.questions[this.currentIndex],o=s===i.correctIndex;this.selectedOption=s,o&&(this.score+=1),this.history.push({question:i,chosenIndex:s,isCorrect:o}),this._render();return}if(e.target.closest("[data-quiz-next]")){this.currentIndex<this.questions.length-1?(this.currentIndex+=1,this.selectedOption=null):this.finished=!0,this._render();return}if(e.target.closest("[data-quiz-restart]")){this.resetState(),this._render();return}e.target.closest("[data-open-learn]")&&this.callbacks.onOpenLearn?.()})}}class Ns{constructor(){this.viewportEl=document.getElementById("viewport-container"),this.canvasEl=document.getElementById("solaris-canvas"),this.labelsEl=document.getElementById("labels-layer"),this.tooltipEl=document.getElementById("canvas-tooltip"),this.demoBannerEl=document.getElementById("demo-banner"),this.scaleInfoBtn=document.getElementById("scale-info-btn"),this.webglFallbackEl=document.getElementById("webgl-fallback"),this.modalBackdropEl=document.getElementById("modal-backdrop"),this.modalContainerEl=document.getElementById("modal-container"),this.loadingScreen=new Es,this.simController=new cs,this.webglReady=!1,this.activeModal=null,this.hoveredBodyId=null,this._hudTimer=0,this.sceneManager=null,this.cameraManager=null,this.renderer=null,this.animationLoop=null,this.textureManager=null,this.solarSystem=null,this.cameraControls=null,this.interactionManager=null,this.labelsOverlay=null,this.sidebar=null,this.toolbar=null,this.planetDetails=null,this.learningPanel=null,this.planetComparison=null,this.quizModal=null,this._onResize=this._onResize.bind(this),this._onKeyDown=this._onKeyDown.bind(this),this._onFullscreenChange=this._onFullscreenChange.bind(this),this._onBeforeUnload=this._onBeforeUnload.bind(this)}async init(){if(this._initUI(),this._bindGlobalEvents(),!de.isWebGLAvailable()){this.webglFallbackEl.classList.remove("hidden"),this.loadingScreen.hide();return}try{const e=this.viewportEl.clientWidth||window.innerWidth,t=this.viewportEl.clientHeight||window.innerHeight;this.sceneManager=new Lt,this.cameraManager=new It(e,t),this.renderer=new de(this.canvasEl,e,t),this.textureManager=new Rt(this.renderer.getMaxAnisotropy()),this.solarSystem=new es(this.textureManager),await this.solarSystem.init((s,i)=>{this.loadingScreen.setProgress(s,i)}),this.sceneManager.add(this.solarSystem.group),this.solarSystem.applySettings(this.simController.state),this.cameraControls=new _s(this.cameraManager.camera,this.canvasEl),this.interactionManager=new ks(this.canvasEl,this.cameraManager.camera,()=>this.solarSystem.getInteractableMeshes(),{onSelect:s=>this.selectBody(s,!0),onHover:(s,i,o)=>this._handleHover(s,i,o),onHoverMove:(s,i,o)=>this._positionTooltip(s,i,o)}),this.labelsOverlay=new Ps(this.labelsEl,s=>this.selectBody(s,!0)),this.labelsOverlay.setVisible(this.simController.state.showLabels),this.labelsOverlay.setOrbitsVisible(this.simController.state.showOrbits),this.animationLoop=new Ot,this.animationLoop.add(s=>this._tick(s)),this.animationLoop.start(),this.webglReady=!0,this.loadingScreen.setProgress(1,"Ready"),this.loadingScreen.hide()}catch(e){console.error("Solaris 3D initialization error:",e),this.webglFallbackEl.classList.remove("hidden"),this.loadingScreen.hide()}}_initUI(){this.sidebar=new Cs(document.getElementById("sidebar"),{onSelect:(e,t)=>this.selectBody(e,t),onOverview:()=>this.returnToOverview()}),this.toolbar=new Ls(document.getElementById("top-bar"),document.getElementById("sim-toolbar"),document.getElementById("settings-popover"),{onToggleSidebar:()=>this.sidebar.toggleCollapsed(),onOverview:()=>this.returnToOverview(),onOpenLearn:()=>this.openModal("learn"),onOpenCompare:e=>this.openModal("compare",e),onOpenQuiz:()=>this.openModal("quiz"),onOpenShortcuts:()=>this.openModal("shortcuts"),onToggleFullscreen:()=>this.toggleFullscreen(),onTogglePlay:()=>this.simController.togglePlay(),onToggleDirection:()=>this.simController.toggleDirection(),onStepDays:()=>this.stepSimulation(),onResetSim:()=>this.resetSimulation(),onJumpToday:()=>this.jumpToToday(),onSetDateISO:e=>this.setSimulationDateISO(e),onSetSpeed:e=>this.simController.setSpeed(e),onToggleOrbits:()=>this.simController.setShowOrbits(!this.simController.state.showOrbits),onToggleLabels:()=>this.simController.setShowLabels(!this.simController.state.showLabels),onSetOrbits:e=>this.simController.setShowOrbits(e),onSetLabels:e=>this.simController.setShowLabels(e),onSetAsteroidBelt:e=>this.simController.setShowAsteroidBelt(e),onSetAxialTilt:e=>this.simController.setShowAxialTilt(e),onSetMoon:e=>this.simController.setShowMoon(e),onSetPlanetScale:e=>this.simController.setPlanetScaleMultiplier(e)}),this.planetDetails=new Is(document.getElementById("planet-details"),{onClose:()=>this.clearSelection(),onFocus:e=>this.focusBody(e),onOverview:()=>this.returnToOverview(),onCompare:e=>this.openModal("compare",e)}),this.learningPanel=new Os({onClose:()=>this.closeModal(),onLaunchDemo:e=>this._launchLessonDemo(e)}),this.planetComparison=new $s({onClose:()=>this.closeModal()}),this.quizModal=new Bs({onClose:()=>this.closeModal(),onOpenLearn:()=>this.openModal("learn")}),this.simController.subscribe(e=>{this.toolbar.syncState(e),this.toolbar.updateDate(e.elapsedDays),this.solarSystem&&this.solarSystem.applySettings(e),this.labelsOverlay&&(this.labelsOverlay.setVisible(e.showLabels),this.labelsOverlay.setOrbitsVisible(e.showOrbits))}),this.toolbar.syncState(this.simController.state),this.toolbar.updateDate(this.simController.state.elapsedDays)}_bindGlobalEvents(){window.addEventListener("resize",this._onResize),window.addEventListener("keydown",this._onKeyDown),document.addEventListener("fullscreenchange",this._onFullscreenChange),window.addEventListener("beforeunload",this._onBeforeUnload),this.scaleInfoBtn.addEventListener("click",()=>this.openModal("scale")),this.modalBackdropEl.addEventListener("pointerdown",e=>{e.target===this.modalBackdropEl&&this.closeModal()}),this.demoBannerEl.addEventListener("click",e=>{const t=e.target.closest("[data-return-lesson]");if(t){const s=t.dataset.returnLesson;this._clearDemoBanner(),this.openModal("learn",s);return}e.target.closest("[data-dismiss-demo]")&&this._clearDemoBanner()})}_tick(e){this.simController.update(e);const{elapsedDays:t,selectedBodyId:s}=this.simController.state;this.solarSystem.update(t,e),this.cameraControls.update(),this.renderer.render(this.sceneManager.scene,this.cameraManager.camera);const i=this.viewportEl.clientWidth,o=this.viewportEl.clientHeight;if(this.labelsOverlay.update(this.solarSystem,this.cameraManager.camera,i,o),this._hudTimer+=e,this._hudTimer>=.1&&(this._hudTimer=0,this.toolbar.updateDate(t),s&&this.planetDetails.isOpen())){const r=this.solarSystem.getBody(s);r&&typeof r.getTelemetry=="function"&&this.planetDetails.updateLiveTelemetry(r.getTelemetry(t))}}selectBody(e,t=!1){O.has(e)&&(this.simController.setSelectedBody(e),this.sidebar.setSelected(e),this.labelsOverlay?.setSelected(e),this.solarSystem?.setHighlightedBody(e,this.hoveredBodyId),t?this.focusBody(e):this.planetDetails.show(e,this.simController.state.focusedBodyId===e))}focusBody(e){if(!this.webglReady)return;const t=this.solarSystem.getBody(e);t&&(this.simController.setSelectedBody(e),this.simController.setFocusedBody(e),this.sidebar.setSelected(e),this.labelsOverlay?.setSelected(e),this.solarSystem.setHighlightedBody(e,this.hoveredBodyId),this.cameraControls.focusOnBody(t),this.planetDetails.show(e,!0),typeof t.getTelemetry=="function"&&this.planetDetails.updateLiveTelemetry(t.getTelemetry(this.simController.state.elapsedDays)))}clearSelection(){this.simController.setSelectedBody(null),this.simController.setFocusedBody(null),this.sidebar.setSelected(null),this.labelsOverlay?.setSelected(null),this.planetDetails.hide(),this.solarSystem?.setHighlightedBody(null,this.hoveredBodyId),this.cameraControls?.clearFocus()}returnToOverview(){this._clearDemoBanner(),this.clearSelection(),this.cameraControls?.resetOverview()}resetSimulation(){this.simController.reset(),this.solarSystem&&this.solarSystem.update(0,0)}stepSimulation(){const e=this.simController.state.timeDirection;this.simController.stepDays(e*1),this._syncBodiesImmediate()}jumpToToday(){this.simController.jumpToToday(),this._syncBodiesImmediate()}setSimulationDateISO(e){this.simController.setDateFromISO(e),this._syncBodiesImmediate()}_syncBodiesImmediate(){if(!this.solarSystem)return;const{elapsedDays:e,selectedBodyId:t}=this.simController.state;if(this.solarSystem.update(e,0),t&&this.planetDetails.isOpen()){const s=this.solarSystem.getBody(t);s&&typeof s.getTelemetry=="function"&&this.planetDetails.updateLiveTelemetry(s.getTelemetry(e))}}stepSelectedBody(e){const t=this.simController.state.selectedBodyId,s=k.findIndex(o=>o.id===t);let i;s<0?i=e>=0?0:k.length-1:i=(s+e+k.length)%k.length,this.selectBody(k[i].id,!0)}_launchLessonDemo(e){if(this.closeModal(),!this.webglReady||!e?.demo?.action)return;const t=e.demo.action;t.speed!==void 0&&this.simController.setSpeed(t.speed),t.showOrbits!==void 0&&this.simController.setShowOrbits(t.showOrbits),t.showLabels!==void 0&&this.simController.setShowLabels(t.showLabels),t.showAxialTilt!==void 0&&this.simController.setShowAxialTilt(t.showAxialTilt),t.showMoon!==void 0&&this.simController.setShowMoon(t.showMoon),this.simController.setPlaying(!0),t.type==="focus"&&t.bodyId?this.focusBody(t.bodyId):t.type==="view"&&t.position?(this.clearSelection(),this.cameraControls.moveToView(t.position,t.target||[0,0,0]),t.selectBodyId&&this.selectBody(t.selectBodyId,!1)):this.returnToOverview(),this._showDemoBanner(e)}_showDemoBanner(e){this.demoBannerEl.classList.remove("hidden"),this.demoBannerEl.innerHTML=`
      <div class="demo-banner-text">
        <span class="demo-live-dot"></span>
        <span>${h(e.demo.bannerText)}</span>
      </div>
      <div class="demo-banner-actions">
        <button type="button" class="btn btn-secondary btn-xs" data-return-lesson="${e.id}">
          ${d("book",13)}
          <span>Return to Lesson</span>
        </button>
        <button type="button" class="icon-btn icon-btn-xs" data-dismiss-demo aria-label="Dismiss demo banner">
          ${d("close",14)}
        </button>
      </div>
    `}_clearDemoBanner(){this.demoBannerEl.classList.add("hidden"),this.demoBannerEl.innerHTML=""}_handleHover(e,t,s){if(this.hoveredBodyId=e,this.solarSystem?.setHighlightedBody(this.simController.state.selectedBodyId,e),!e){this.tooltipEl.classList.add("hidden");return}const i=O.get(e);i&&(this.tooltipEl.innerHTML=`
      <span class="tooltip-dot" style="background:${i.colorHex}"></span>
      <div>
        <strong>${h(i.name)}</strong>
        <span class="tooltip-sub">${i.isStar?i.classification:`${u(i.real.distanceAU,2)} AU · Click to inspect`}</span>
      </div>
    `,this.tooltipEl.classList.remove("hidden"),this._positionTooltip(e,t,s))}_positionTooltip(e,t,s){if(this.tooltipEl.classList.contains("hidden"))return;const o=Math.min(t+16,window.innerWidth-210),r=Math.max(64,s-14);this.tooltipEl.style.transform=`translate3d(${o}px, ${r}px, 0)`}openModal(e,t=null){this.toolbar.closeSettings(),this.activeModal=e,this.modalContainerEl.className=`modal-container modal-${e}`,this.modalBackdropEl.classList.remove("hidden"),e==="learn"?this.learningPanel.mount(this.modalContainerEl,t):e==="compare"?this.planetComparison.mount(this.modalContainerEl,t):e==="quiz"?this.quizModal.mount(this.modalContainerEl):e==="scale"?this._renderScaleModal():e==="shortcuts"&&this._renderShortcutsModal()}closeModal(){this.activeModal&&(this.activeModal=null,this.modalBackdropEl.classList.add("hidden"),this.modalContainerEl.innerHTML="",this.modalContainerEl.onclick=null,this.modalContainerEl.onchange=null)}_renderScaleModal(){this.modalContainerEl.innerHTML=`
      <div class="modal-header">
        <div class="modal-title-group">
          <span class="modal-kicker">Scientific Transparency</span>
          <h2 id="modal-title" class="modal-title">Real Astronomy vs. 3D Visualization Scale</h2>
        </div>
        <button type="button" class="icon-btn" data-modal-close aria-label="Close">
          ${d("close",18)}
        </button>
      </div>
      <div class="info-modal-body">
        <p>
          The true Solar System spans immense distances compared to planetary diameters.
          At an exact 1:1 scale, if the Sun were the size of a basketball, Earth would be a tiny 2 mm pinhead 26 meters away, and Neptune would lie nearly 800 meters distant—making interactive 3D navigation nearly impossible.
        </p>
        <div class="info-two-col">
          <div class="info-box">
            <h4>Scientifically Authentic in Solaris 3D</h4>
            <ul>
              <li><strong>Keplerian Orbits:</strong> Uses NASA JPL J2000.0 orbital eccentricity (<em>e</em>), inclination (<em>i</em>), ascending node (Ω), argument of perihelion (ω), and phase angle (M₀).</li>
              <li><strong>Relative Orbital Periods:</strong> Solved via Kepler’s Equation from reference epoch <strong>${ue.name}</strong> (${ue.label}).</li>
              <li><strong>Axial Tilts &amp; Spin Directions:</strong> True obliquities including retrograde Venus (177.4°) and sideways Uranus (97.8°).</li>
              <li><strong>Data Panels &amp; Charts:</strong> 100% real NASA Planetary Fact Sheet figures with explicit units.</li>
            </ul>
          </div>
          <div class="info-box">
            <h4>Artistically Scaled for Exploration</h4>
            <ul>
              <li><strong>Planetary Radii:</strong> Compressed relative to the Sun and enlarged relative to orbital radii so every planet is visible and inspectable (preserving true size ranking).</li>
              <li><strong>Semi-Major Axes:</strong> Non-linear distance spacing keeps inner terrestrial worlds separated from the Sun while bringing outer ice giants within comfortable zoom range.</li>
              <li><strong>Rotation Visual Speed:</strong> Gently capped at high time-lapse speeds to avoid distracting strobing.</li>
            </ul>
          </div>
        </div>
      </div>
    `,this.modalContainerEl.onclick=e=>{e.target.closest("[data-modal-close]")&&this.closeModal()}}_renderShortcutsModal(){this.modalContainerEl.innerHTML=`
      <div class="modal-header">
        <div class="modal-title-group">
          <span class="modal-kicker">Controls &amp; Navigation</span>
          <h2 id="modal-title" class="modal-title">Keyboard Shortcuts &amp; Mouse Controls</h2>
        </div>
        <button type="button" class="icon-btn" data-modal-close aria-label="Close">
          ${d("close",18)}
        </button>
      </div>
      <div class="info-modal-body">
        <div class="shortcuts-grid">
          <div class="shortcut-row"><kbd>Space</kbd><span>Play / Pause planetary simulation</span></div>
          <div class="shortcut-row"><kbd>B</kbd><span>Reverse / Forward orbital time</span></div>
          <div class="shortcut-row"><kbd>T</kbd><span>Jump to today’s live planetary positions</span></div>
          <div class="shortcut-row"><kbd>R</kbd><span>Reset simulation to J2000.0 epoch</span></div>
          <div class="shortcut-row"><kbd>1 – 9</kbd><span>Focus Sun (1) through Neptune (9)</span></div>
          <div class="shortcut-row"><kbd>← / →</kbd><span>Step to previous / next celestial body</span></div>
          <div class="shortcut-row"><kbd>F</kbd><span>Toggle fullscreen 3D exploration</span></div>
          <div class="shortcut-row"><kbd>Esc</kbd><span>Close modal / inspector or exit focus mode</span></div>
          <div class="shortcut-row"><kbd>Left Drag</kbd><span>Orbit camera around target</span></div>
          <div class="shortcut-row"><kbd>Right Drag</kbd><span>Pan camera across space</span></div>
          <div class="shortcut-row"><kbd>Scroll / Pinch</kbd><span>Zoom in and out</span></div>
          <div class="shortcut-row"><kbd>Click Planet</kbd><span>Inspect data and smoothly focus camera</span></div>
        </div>
      </div>
    `,this.modalContainerEl.onclick=e=>{e.target.closest("[data-modal-close]")&&this.closeModal()}}toggleFullscreen(){document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})}_onFullscreenChange(){this.toolbar.setFullscreenState(!!document.fullscreenElement)}_onKeyDown(e){if(Ds(e)||e.metaKey||e.ctrlKey||e.altKey)return;const t=e.key;if(t==="Escape"){this.activeModal?this.closeModal():this.toolbar.settingsOpen?this.toolbar.closeSettings():(this.planetDetails.isOpen()||this.simController.state.focusedBodyId)&&this.returnToOverview();return}if(!this.activeModal){if(e.code==="Space")e.preventDefault(),this.simController.togglePlay();else if(t==="r"||t==="R")this.resetSimulation();else if(t==="b"||t==="B")this.simController.toggleDirection();else if(t==="t"||t==="T")this.jumpToToday();else if(t==="f"||t==="F")this.toggleFullscreen();else if(t==="ArrowRight")e.preventDefault(),this.stepSelectedBody(1);else if(t==="ArrowLeft")e.preventDefault(),this.stepSelectedBody(-1);else if(t>="1"&&t<="9"){const s=Number(t)-1,i=k[s];i&&this.selectBody(i.id,!0)}}}_onResize(){if(!this.webglReady)return;const e=this.viewportEl.clientWidth||window.innerWidth,t=this.viewportEl.clientHeight||window.innerHeight;this.cameraManager.resize(e,t),this.renderer.resize(e,t)}_onBeforeUnload(){this.dispose()}dispose(){window.removeEventListener("resize",this._onResize),window.removeEventListener("keydown",this._onKeyDown),document.removeEventListener("fullscreenchange",this._onFullscreenChange),window.removeEventListener("beforeunload",this._onBeforeUnload),this.animationLoop?.dispose(),this.interactionManager?.dispose(),this.cameraControls?.dispose(),this.labelsOverlay?.dispose(),this.solarSystem?.dispose(),this.textureManager?.dispose(),this.sceneManager?.dispose(),this.renderer?.dispose()}}const zs=new Ns;zs.init();
