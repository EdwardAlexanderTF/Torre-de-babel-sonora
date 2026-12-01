import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Ondas acústicas concéntricas en 3D que se expanden cuando el objeto reproduce audio.
 */
function OndasSonoras3D({ color = '#a94d32', activo = false }) {
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();

  useFrame(({ clock }) => {
    if (!activo) return;
    const t = clock.getElapsedTime();
    const refs = [ring1.current, ring2.current, ring3.current];
    refs.forEach((mesh, idx) => {
      if (!mesh) return;
      const fase = (t * 0.65 + idx * 0.33) % 1;
      const escala = 0.55 + fase * 1.15;
      mesh.scale.set(escala, escala, escala);
      mesh.material.opacity = (1 - fase) * 0.55;
    });
  });

  if (!activo) return null;

  return (
    <group position={[0, -0.32, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      {[ring1, ring2, ring3].map((refObj, i) => (
        <mesh key={i} ref={refObj}>
          <ringGeometry args={[0.42, 0.455, 48]} />
          <meshBasicMaterial color={color} transparent opacity={0.4} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * 1. CASO 1 — SUJETO: "Una sonrisa" (escultura orgánica de arco/sonrisa en terracota y hueso)
 */
function SonrisaEscultorica3D({ modoVelo, reproduciendo, colorAcento }) {
  const { arcoSuperior, arcoInferior } = useMemo(() => {
    const curvaInf = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.62, 0.14, 0),
      new THREE.Vector3(-0.32, -0.18, 0.14),
      new THREE.Vector3(0, -0.28, 0.2),
      new THREE.Vector3(0.32, -0.18, 0.14),
      new THREE.Vector3(0.62, 0.14, 0),
    ]);
    const curvaSup = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.58, 0.15, 0),
      new THREE.Vector3(-0.24, -0.02, 0.16),
      new THREE.Vector3(0, 0.04, 0.19),
      new THREE.Vector3(0.24, -0.02, 0.16),
      new THREE.Vector3(0.58, 0.15, 0),
    ]);
    return {
      arcoInferior: new THREE.TubeGeometry(curvaInf, 44, 0.085, 16, false),
      arcoSuperior: new THREE.TubeGeometry(curvaSup, 44, 0.06, 16, false),
    };
  }, []);

  const matPrincipal = modoVelo
    ? { color: '#f3eadb', roughness: 0.55, metalness: 0.08, transparent: true, opacity: 0.42 }
    : {
        color: colorAcento || '#b85636',
        roughness: 0.42,
        metalness: 0.12,
        emissive: reproduciendo ? '#6b2712' : '#000000',
        emissiveIntensity: reproduciendo ? 0.35 : 0,
      };

  const matHueso = modoVelo
    ? { color: '#fbf7ef', roughness: 0.5, transparent: true, opacity: 0.34 }
    : { color: '#efe6d6', roughness: 0.38, metalness: 0.05 };

  return (
    <group position={[0, 0.08, 0]}>
      <mesh geometry={arcoInferior} castShadow={!modoVelo}>
        <meshStandardMaterial {...matPrincipal} />
      </mesh>
      <mesh geometry={arcoSuperior} castShadow={!modoVelo}>
        <meshStandardMaterial {...matPrincipal} />
      </mesh>
      {/* Comisuras esculpidas */}
      <mesh position={[-0.62, 0.14, 0]}>
        <sphereGeometry args={[0.078, 16, 16]} />
        <meshStandardMaterial {...matHueso} />
      </mesh>
      <mesh position={[0.62, 0.14, 0]}>
        <sphereGeometry args={[0.078, 16, 16]} />
        <meshStandardMaterial {...matHueso} />
      </mesh>
      {/* Aro orbital sutil que encuadra la sonrisa */}
      <mesh rotation={[0.25, 0, 0]} position={[0, -0.04, -0.04]}>
        <torusGeometry args={[0.74, 0.014, 12, 64]} />
        <meshStandardMaterial {...matHueso} />
      </mesh>
    </group>
  );
}

/**
 * 2. CASO 1 — COMPOSITOR: "Tela al viento" (pañoleta/lienzo ondulante en 3D con memoria de viento)
 */
function TelaAlViento3D({ modoVelo, reproduciendo }) {
  const meshRef = useRef();

  const geom = useMemo(() => {
    const g = new THREE.PlaneGeometry(1.15, 0.82, 24, 18);
    return g;
  }, []);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = clock.getElapsedTime() * (reproduciendo ? 2.4 : 1.1);
    const pos = mesh.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const amp = reproduciendo ? 0.16 : 0.095;
      const z =
        Math.sin(x * 3.8 + t) * amp +
        Math.cos(y * 3.1 + t * 0.8) * (amp * 0.55) +
        (x + 0.6) * 0.08 * Math.sin(t * 0.9);
      pos.setZ(i, z);
    }
    pos.needsUpdate = true;
    mesh.geometry.computeVertexNormals();
  });

  return (
    <group position={[0, 0.06, 0]}>
      {/* Mástil fino de bronce que sostiene un extremo */}
      <mesh position={[-0.6, -0.1, 0]} castShadow={!modoVelo}>
        <cylinderGeometry args={[0.022, 0.028, 1.05, 14]} />
        <meshStandardMaterial color="#8c7552" roughness={0.35} metalness={0.72} />
      </mesh>
      <mesh position={[-0.6, 0.44, 0]}>
        <sphereGeometry args={[0.042, 16, 16]} />
        <meshStandardMaterial color="#b3986c" roughness={0.3} metalness={0.78} />
      </mesh>
      {/* Pañoleta ondulante */}
      <mesh ref={meshRef} geometry={geom} position={[0, 0.05, 0]} castShadow={!modoVelo}>
        <meshStandardMaterial
          color="#3f6b5e"
          roughness={0.78}
          metalness={0.05}
          side={THREE.DoubleSide}
          emissive={reproduciendo ? '#1c3d33' : '#000000'}
          emissiveIntensity={reproduciendo ? 0.4 : 0}
        />
      </mesh>
    </group>
  );
}

/**
 * 3. CASO 1 — IA: "Lápiz digital" (stylus metálico sobre tablet translúcida con trazo luminoso)
 */
function LapizDigital3D({ reproduciendo }) {
  const stylusRef = useRef();

  useFrame(({ clock }) => {
    if (!stylusRef.current) return;
    const t = clock.getElapsedTime();
    stylusRef.current.position.x = Math.sin(t * (reproduciendo ? 2.1 : 0.7)) * 0.14;
    stylusRef.current.position.y = 0.24 + Math.cos(t * (reproduciendo ? 3.2 : 1.1)) * 0.04;
  });

  return (
    <group position={[0, -0.05, 0]}>
      {/* Tablet / cuaderno digital inclinado */}
      <group rotation={[-0.42, 0.18, 0]} position={[0, -0.08, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.05, 0.045, 0.74]} />
          <meshStandardMaterial color="#2f363d" roughness={0.35} metalness={0.68} />
        </mesh>
        <mesh position={[0, 0.026, 0]}>
          <boxGeometry args={[0.94, 0.01, 0.64]} />
          <meshStandardMaterial
            color="#d8e3ea"
            roughness={0.18}
            metalness={0.12}
            emissive="#4a7796"
            emissiveIntensity={reproduciendo ? 0.55 : 0.22}
          />
        </mesh>
        {/* Líneas sutiles de cuaderno digital */}
        {[-0.16, 0, 0.16].map((zOff, idx) => (
          <mesh key={idx} position={[0, 0.034, zOff]}>
            <boxGeometry args={[0.72, 0.004, 0.012]} />
            <meshBasicMaterial color="#3c607a" transparent opacity={0.5} />
          </mesh>
        ))}
      </group>

      {/* Lápiz digital flotando en ángulo */}
      <group ref={stylusRef} position={[0.05, 0.24, 0.04]} rotation={[0.18, 0.2, -0.62]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.04, 0.042, 0.92, 20]} />
          <meshStandardMaterial color="#eae4d8" roughness={0.28} metalness={0.45} />
        </mesh>
        {/* Punta cónica metálica */}
        <mesh position={[0, -0.54, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.04, 0.18, 20]} />
          <meshStandardMaterial
            color="#3c607a"
            roughness={0.22}
            metalness={0.75}
            emissive={reproduciendo ? '#5ca1cf' : '#000000'}
            emissiveIntensity={reproduciendo ? 0.7 : 0}
          />
        </mesh>
        {/* Anillo táctil superior */}
        <mesh position={[0, 0.34, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 0.07, 20]} />
          <meshStandardMaterial color="#3c607a" roughness={0.3} metalness={0.8} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * 4. CASO 2 — SUJETO: "Mentón metacho" (mandíbula erguida facetada + barba larga escultórica)
 */
function MentonMetacho3D({ modoVelo, reproduciendo, colorAcento }) {
  const matBronce = modoVelo
    ? { color: '#efe6d5', roughness: 0.55, transparent: true, opacity: 0.4 }
    : {
        color: '#342c24',
        roughness: 0.44,
        metalness: 0.62,
        emissive: reproduciendo ? '#422c14' : '#000000',
        emissiveIntensity: reproduciendo ? 0.4 : 0,
      };

  const matMandibula = modoVelo
    ? { color: '#fbf7ef', roughness: 0.5, transparent: true, opacity: 0.36 }
    : { color: colorAcento || '#c9b492', roughness: 0.48, metalness: 0.18 };

  const hebras = [
    [-0.24, -0.06, 0.02, 0.62, 0.14],
    [-0.12, -0.14, 0.08, 0.78, 0.07],
    [0, -0.2, 0.11, 0.9, 0],
    [0.12, -0.14, 0.08, 0.78, -0.07],
    [0.24, -0.06, 0.02, 0.62, -0.14],
  ];

  return (
    <group position={[0, 0.16, 0]} rotation={[-0.14, 0, 0]}>
      {/* Mentón / mandíbula levantada en piedra tallada */}
      <mesh position={[0, 0.28, 0.04]} castShadow={!modoVelo}>
        <cylinderGeometry args={[0.38, 0.25, 0.28, 7]} />
        <meshStandardMaterial {...matMandibula} />
      </mesh>
      {/* Relieve del labio/mentón erguido */}
      <mesh position={[0, 0.22, 0.26]} rotation={[0.1, 0, 0]}>
        <boxGeometry args={[0.28, 0.06, 0.12]} />
        <meshStandardMaterial {...matMandibula} />
      </mesh>
      {/* Hebras largas escultóricas de la barba */}
      {hebras.map(([x, y, z, h, rotZ], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[0.08, 0, rotZ]} castShadow={!modoVelo}>
          <coneGeometry args={[0.095, h, 6]} />
          <meshStandardMaterial {...matBronce} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * 5. CASO 2 — COMPOSITOR: "Gafas de realidad aumentada" (visor RA + aros holográficos)
 */
function GafasRA3D({ reproduciendo }) {
  const hudRef = useRef();

  useFrame(({ clock }) => {
    if (!hudRef.current) return;
    hudRef.current.rotation.z = clock.getElapsedTime() * (reproduciendo ? 1.4 : 0.35);
  });

  return (
    <group position={[0, 0.05, 0]}>
      {/* Puente y montura superior */}
      <mesh position={[0, 0.16, 0.14]} castShadow>
        <boxGeometry args={[1.18, 0.07, 0.08]} />
        <meshStandardMaterial color="#2a2f2d" roughness={0.3} metalness={0.78} />
      </mesh>
      {/* Visor translúcido izquierdo y derecho */}
      <mesh position={[-0.31, 0.02, 0.16]} castShadow>
        <boxGeometry args={[0.48, 0.3, 0.05]} />
        <meshStandardMaterial
          color="#7ba393"
          roughness={0.14}
          metalness={0.25}
          transparent
          opacity={0.74}
          emissive="#3f6b5e"
          emissiveIntensity={reproduciendo ? 0.65 : 0.25}
        />
      </mesh>
      <mesh position={[0.31, 0.02, 0.16]} castShadow>
        <boxGeometry args={[0.48, 0.3, 0.05]} />
        <meshStandardMaterial
          color="#7ba393"
          roughness={0.14}
          metalness={0.25}
          transparent
          opacity={0.74}
          emissive="#3f6b5e"
          emissiveIntensity={reproduciendo ? 0.65 : 0.25}
        />
      </mesh>
      {/* Patillas hacia atrás */}
      <mesh position={[-0.58, 0.09, -0.22]} castShadow>
        <boxGeometry args={[0.05, 0.07, 0.78]} />
        <meshStandardMaterial color="#3c4340" roughness={0.35} metalness={0.75} />
      </mesh>
      <mesh position={[0.58, 0.09, -0.22]} castShadow>
        <boxGeometry args={[0.05, 0.07, 0.78]} />
        <meshStandardMaterial color="#3c4340" roughness={0.35} metalness={0.75} />
      </mesh>
      {/* Retícula holográfica flotante frente al lente */}
      <group ref={hudRef} position={[0.31, 0.02, 0.26]}>
        <mesh>
          <torusGeometry args={[0.13, 0.01, 10, 32]} />
          <meshBasicMaterial color="#b6d5c8" transparent opacity={0.85} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.28, 0.01, 0.01]} />
          <meshBasicMaterial color="#b6d5c8" transparent opacity={0.6} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * 6. CASO 2 — IA: "Cárcel de flores" (jaula cilíndrica de barrotes rodeada de flores de porcelana)
 */
function CarcelFlores3D({ reproduciendo }) {
  const barrotes = useMemo(() => {
    return Array.from({ length: 10 }, (_, i) => {
      const ang = (i / 10) * Math.PI * 2;
      return [Math.cos(ang) * 0.42, 0.04, Math.sin(ang) * 0.42];
    });
  }, []);

  const flores = useMemo(
    () => [
      [0.48, 0.24, 0.16, '#e2a39b'],
      [-0.45, 0.14, 0.24, '#f0d6b8'],
      [0.14, -0.18, 0.48, '#d98e86'],
      [-0.22, 0.38, -0.36, '#e8c4be'],
      [0.36, -0.26, -0.32, '#f2e0c8'],
      [0, 0.56, 0, '#e2a39b'],
    ],
    []
  );

  return (
    <group position={[0, 0.02, 0]}>
      {/* Base y corona de la jaula */}
      <mesh position={[0, -0.38, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.032, 12, 36]} />
        <meshStandardMaterial color="#2a3138" roughness={0.4} metalness={0.82} />
      </mesh>
      <mesh position={[0, 0.42, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.028, 12, 36]} />
        <meshStandardMaterial color="#2a3138" roughness={0.4} metalness={0.82} />
      </mesh>
      {/* Barrotes verticales */}
      {barrotes.map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <cylinderGeometry args={[0.018, 0.018, 0.82, 10]} />
          <meshStandardMaterial color="#343d46" roughness={0.35} metalness={0.85} />
        </mesh>
      ))}
      {/* Núcleo lumínico interno sutil */}
      <mesh position={[0, 0.02, 0]}>
        <octahedronGeometry args={[0.16, 0]} />
        <meshStandardMaterial
          color="#74a4c4"
          roughness={0.2}
          metalness={0.3}
          emissive="#4f85ab"
          emissiveIntensity={reproduciendo ? 0.9 : 0.35}
        />
      </mesh>
      {/* Flores envolviendo la reja */}
      {flores.map(([fx, fy, fz, col], idx) => (
        <group key={idx} position={[fx, fy, fz]}>
          {[0, 1, 2, 3, 4].map((p) => {
            const a = (p / 5) * Math.PI * 2;
            return (
              <mesh key={p} position={[Math.cos(a) * 0.065, Math.sin(a) * 0.065, 0]}>
                <sphereGeometry args={[0.052, 12, 12]} />
                <meshStandardMaterial color={col} roughness={0.55} metalness={0.05} />
              </mesh>
            );
          })}
          <mesh>
            <sphereGeometry args={[0.04, 12, 12]} />
            <meshStandardMaterial color="#c99548" roughness={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * 7. CASO 3 — SUJETO: "Alas del ángel" (alas modulares ensambladas como piezas de rompecabezas)
 */
function AlasRompecabezas3D({ modoVelo, reproduciendo, colorAcento }) {
  const izqRef = useRef();
  const derRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const aleteo = Math.sin(t * (reproduciendo ? 2.6 : 1.0)) * (reproduciendo ? 0.22 : 0.07);
    if (izqRef.current) izqRef.current.rotation.y = 0.22 + aleteo;
    if (derRef.current) derRef.current.rotation.y = -0.22 - aleteo;
  });

  const piezasAla = [
    [0.24, 0.26, 0, 0.34, 0.14, 0.14],
    [0.52, 0.34, -0.04, 0.36, 0.13, 0.24],
    [0.32, 0.07, 0.02, 0.36, 0.12, 0.05],
    [0.62, 0.12, -0.02, 0.34, 0.11, 0.12],
    [0.26, -0.13, 0.02, 0.3, 0.11, -0.14],
    [0.48, -0.16, -0.02, 0.28, 0.1, -0.22],
  ];

  const matPluma = modoVelo
    ? { color: '#f4eee2', roughness: 0.5, transparent: true, opacity: 0.4 }
    : {
        color: '#efe7d8',
        roughness: 0.42,
        metalness: 0.08,
        emissive: reproduciendo ? '#3d574d' : '#000000',
        emissiveIntensity: reproduciendo ? 0.32 : 0,
      };

  const matEncaje = modoVelo
    ? { color: '#dfd4c0', roughness: 0.55, transparent: true, opacity: 0.35 }
    : { color: colorAcento || '#a94d32', roughness: 0.45, metalness: 0.22 };

  return (
    <group position={[0, 0.06, 0]}>
      {/* Núcleo central de unión */}
      <mesh castShadow={!modoVelo}>
        <octahedronGeometry args={[0.11, 0]} />
        <meshStandardMaterial {...matEncaje} />
      </mesh>

      {/* Ala derecha */}
      <group ref={derRef} position={[0.04, 0, 0]}>
        {piezasAla.map(([x, y, z, w, h, rotZ], i) => (
          <group key={`der-${i}`} position={[x, y, z]} rotation={[0, 0, rotZ]}>
            <mesh castShadow={!modoVelo}>
              <boxGeometry args={[w, h, 0.055]} />
              <meshStandardMaterial {...matPluma} />
            </mesh>
            {/* Pestaña de rompecabezas */}
            <mesh position={[-w * 0.48, 0, 0]}>
              <sphereGeometry args={[0.036, 12, 12]} />
              <meshStandardMaterial {...matEncaje} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Ala izquierda (espejo) */}
      <group ref={izqRef} position={[-0.04, 0, 0]}>
        {piezasAla.map(([x, y, z, w, h, rotZ], i) => (
          <group key={`izq-${i}`} position={[-x, y, z]} rotation={[0, 0, -rotZ]}>
            <mesh castShadow={!modoVelo}>
              <boxGeometry args={[w, h, 0.055]} />
              <meshStandardMaterial {...matPluma} />
            </mesh>
            <mesh position={[w * 0.48, 0, 0]}>
              <sphereGeometry args={[0.036, 12, 12]} />
              <meshStandardMaterial {...matEncaje} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/**
 * 8. CASO 3 — COMPOSITOR: "Batea muisca" (vasija cóncava tallada + agua interior + brote/matica)
 */
function BateaMuisca3D({ reproduciendo }) {
  const bateaGeom = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.01, -0.22),
      new THREE.Vector2(0.24, -0.22),
      new THREE.Vector2(0.46, -0.14),
      new THREE.Vector2(0.62, 0.04),
      new THREE.Vector2(0.56, 0.07),
      new THREE.Vector2(0.41, -0.09),
      new THREE.Vector2(0.18, -0.15),
      new THREE.Vector2(0.01, -0.15),
    ];
    return new THREE.LatheGeometry(pts, 36);
  }, []);

  return (
    <group position={[0, 0.02, 0]} scale={[1.08, 1, 0.84]}>
      {/* Cuerpo de madera tallada */}
      <mesh geometry={bateaGeom} castShadow>
        <meshStandardMaterial color="#6e4b30" roughness={0.68} metalness={0.08} />
      </mesh>
      {/* Banda dorada muisca alrededor del borde */}
      <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.585, 0.018, 12, 42]} />
        <meshStandardMaterial
          color="#c89b4b"
          roughness={0.34}
          metalness={0.78}
          emissive={reproduciendo ? '#6b4d18' : '#000000'}
          emissiveIntensity={reproduciendo ? 0.45 : 0}
        />
      </mesh>
      {/* Espejo de agua de río interior */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.45, 32]} />
        <meshStandardMaterial color="#49736b" roughness={0.18} metalness={0.3} transparent opacity={0.78} />
      </mesh>
      {/* Brote / "matica" surgiendo del centro */}
      <group position={[0, 0.06, 0]}>
        <mesh position={[0, 0.14, 0]}>
          <cylinderGeometry args={[0.016, 0.022, 0.34, 10]} />
          <meshStandardMaterial color="#3f6b5e" roughness={0.6} />
        </mesh>
        <mesh position={[-0.1, 0.25, 0]} rotation={[0, 0, 0.65]} scale={[1.4, 0.55, 0.7]}>
          <sphereGeometry args={[0.085, 14, 14]} />
          <meshStandardMaterial color="#588a76" roughness={0.55} />
        </mesh>
        <mesh position={[0.1, 0.31, 0]} rotation={[0, 0, -0.65]} scale={[1.4, 0.55, 0.7]}>
          <sphereGeometry args={[0.085, 14, 14]} />
          <meshStandardMaterial color="#588a76" roughness={0.55} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * 9. CASO 3 — IA: "Libro de códigos" (códice / lector electrónico abierto con líneas luminosas)
 */
function LibroElectronico3D({ reproduciendo }) {
  return (
    <group position={[0, 0.06, 0]} rotation={[0.15, -0.22, 0]}>
      {/* Chasis del libro electrónico */}
      <mesh castShadow>
        <boxGeometry args={[0.76, 0.98, 0.085]} />
        <meshStandardMaterial color="#2b3138" roughness={0.34} metalness={0.68} />
      </mesh>
      {/* Pantalla de tinta electrónica con brillo sutil */}
      <mesh position={[0, 0.02, 0.046]}>
        <boxGeometry args={[0.64, 0.8, 0.01]} />
        <meshStandardMaterial
          color="#ebe6dc"
          roughness={0.35}
          emissive="#4a7796"
          emissiveIntensity={reproduciendo ? 0.52 : 0.14}
        />
      </mesh>
      {/* Líneas de código en relieve sobre la pantalla */}
      {[0.24, 0.12, 0, -0.12, -0.24].map((y, idx) => (
        <mesh key={idx} position={[idx % 2 === 0 ? -0.04 : 0.03, y, 0.056]}>
          <boxGeometry args={[idx % 2 === 0 ? 0.44 : 0.32, 0.024, 0.012]} />
          <meshStandardMaterial color={idx === 0 ? '#3c607a' : '#5e6b78'} roughness={0.4} />
        </mesh>
      ))}
      {/* Marcador vertical tipo códice */}
      <mesh position={[0.24, 0.36, 0.058]}>
        <boxGeometry args={[0.07, 0.18, 0.015]} />
        <meshStandardMaterial color="#a94d32" roughness={0.55} />
      </mesh>
    </group>
  );
}

/**
 * Envoltorio animado de cada objeto 3D: controla flotación, rotación y pulsación rítmica.
 */
export default function Objeto3D({
  forma,
  activo = false,
  reproduciendo = false,
  modoVelo = false,
  colorAcento = '#a94d32',
  escala = 1,
}) {
  const grupoRef = useRef();

  useFrame(({ clock }) => {
    const g = grupoRef.current;
    if (!g) return;
    const t = clock.getElapsedTime();

    if (modoVelo) {
      g.rotation.y = t * 0.22;
      g.position.y = Math.sin(t * 0.7) * 0.12;
      g.scale.setScalar(escala);
      return;
    }

    // Rotación contemplativa; acelera suavemente y pulsa rítmicamente cuando suena el audio
    const velRot = reproduciendo ? 0.72 : activo ? 0.34 : 0.18;
    g.rotation.y += velRot * 0.016;
    const flotacion = Math.sin(t * (reproduciendo ? 3.2 : 1.4)) * (reproduciendo ? 0.09 : 0.04);
    g.position.y = flotacion;

    const pulso = reproduciendo ? 1 + Math.sin(t * 5.2) * 0.045 : activo ? 1.05 : 1;
    g.scale.setScalar(escala * pulso);
  });

  const renderForma = () => {
    switch (forma) {
      case 'sonrisa_escultorica':
        return (
          <SonrisaEscultorica3D
            modoVelo={modoVelo}
            reproduciendo={reproduciendo}
            colorAcento={colorAcento}
          />
        );
      case 'tela_al_viento':
        return <TelaAlViento3D modoVelo={modoVelo} reproduciendo={reproduciendo} />;
      case 'lapiz_digital':
        return <LapizDigital3D reproduciendo={reproduciendo} />;
      case 'menton_metacho':
        return (
          <MentonMetacho3D
            modoVelo={modoVelo}
            reproduciendo={reproduciendo}
            colorAcento={colorAcento}
          />
        );
      case 'gafas_ra':
        return <GafasRA3D reproduciendo={reproduciendo} />;
      case 'carcel_flores':
        return <CarcelFlores3D reproduciendo={reproduciendo} />;
      case 'alas_rompecabezas':
        return (
          <AlasRompecabezas3D
            modoVelo={modoVelo}
            reproduciendo={reproduciendo}
            colorAcento={colorAcento}
          />
        );
      case 'batea_muisca':
        return <BateaMuisca3D reproduciendo={reproduciendo} />;
      case 'libro_electronico':
        return <LibroElectronico3D reproduciendo={reproduciendo} />;
      default:
        return (
          <mesh>
            <octahedronGeometry args={[0.42, 1]} />
            <meshStandardMaterial color={colorAcento} roughness={0.45} />
          </mesh>
        );
    }
  };

  return (
    <group>
      <group ref={grupoRef}>{renderForma()}</group>
      {!modoVelo && <OndasSonoras3D color={colorAcento} activo={reproduciendo} />}
    </group>
  );
}
