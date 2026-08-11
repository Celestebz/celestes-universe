import * as THREE from 'three';

const vertexShader = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
const fragmentShader = `varying vec2 vUv; void main(){ vec2 p=vUv-.5; float a=1.0-smoothstep(.12,.72,length(vec2(p.x*.72,p.y*1.5))); float band=sin(p.x*19.0+p.y*8.0)*.5+.5; vec3 col=mix(vec3(.025,.035,.15),vec3(.19,.08,.39),band); gl_FragColor=vec4(col,a*.34); }`;

export default function Nebula() { return <group><mesh position={[-2.5, .7, -8]} rotation={[0, 0, .22]} scale={[1.2, 1, 1]}><planeGeometry args={[18, 10]} /><shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} transparent depthWrite={false} blending={THREE.AdditiveBlending} /></mesh><mesh position={[5, -1.4, -9]} rotation={[0, 0, -.55]} scale={[.72, .5, 1]}><planeGeometry args={[18, 10]} /><shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} transparent depthWrite={false} blending={THREE.AdditiveBlending} /></mesh></group>; }
