import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { obtenerTexturaYesoPentagrama } from './texturasProcedurales';
import Objeto3D from './Objetos3D';
import { EtiquetaTorre3D } from './Cartela3D';

/**
 * Pentagrama arquitectónico tridimensional (5 líneas paralelas finas pegadas al muro)
 * que rodea cada cuerpo de la Torre de Babel sin atravesar el interior de las puertas.
 */
function PentagramaAnillo3D({ radio, yCentro, inclinacion = 0.032 }) {
  const offsets = [-0.26, -0.13, 0, 0.13, 0.26];
  return (
    <group position={[0, yCentro, 0]} rotation={[inclinacion, 0, -inclinacion * 0.55]}>
      {offsets.map((dy, idx) => (
        <mesh key={idx} position={[0, dy, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radio, 0.0085, 8, 72]} />
          <meshStandardMaterial color="#463d33" roughness={0.88} metalness={0.04} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Entrada arquitectónica cerrada / ciega (decorativa, no interactiva).
 * Se adelanta ligeramente sobre un zócalo macizo para evitar intersecciones con el cilindro.
 */
function EntradaCerrada3D({ radio, y, angulo, escala = 1 }) {
  const x = Math.sin(angulo) * radio;
  const z = Math.cos(angulo) * radio;

  return (
    <group position={[x, y, z]} rotation={[0, angulo, 0]} scale={[escala, escala, escala]}>
      {/* Bloque posterior de encaje para sellar la curvatura del muro */}
      <mesh position={[0, -0.05, -0.08]}>
        <boxGeometry args={[0.72, 0.88, 0.22]} />
        <meshStandardMaterial color="#ddd2be" roughness={0.92} />
      </mesh>
      {/* Jambas y arco de piedra desgastada */}
      <mesh position={[-0.3, -0.06, 0.08]}>
        <boxGeometry args={[0.1, 0.8, 0.18]} />
        <meshStandardMaterial color="#d4c8b4" roughness={0.92} />
      </mesh>
      <mesh position={[0.3, -0.06, 0.08]}>
        <boxGeometry args={[0.1, 0.8, 0.18]} />
        <meshStandardMaterial color="#d4c8b4" roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.34, 0.08]}>
        <torusGeometry args={[0.3, 0.058, 10, 22, Math.PI]} />
        <meshStandardMaterial color="#cec1ac" roughness={0.92} />
      </mesh>
      {/* Vano ciego / tapiado en piedra oscura (delante del muro para evitar cortes) */}
      <mesh position={[0, -0.06, 0.04]}>
        <boxGeometry args={[0.5, 0.78, 0.06]} />
        <meshStandardMaterial color="#2e2720" roughness={0.96} />
      </mesh>
      <mesh position={[0, 0.33, 0.075]}>
        <circleGeometry args={[0.25, 22, 0, Math.PI]} />
        <meshStandardMaterial color="#2e2720" roughness={0.96} />
      </mesh>
      {/* Escalón inferior */}
      <mesh position={[0, -0.46, 0.1]}>
        <boxGeometry args={[0.76, 0.08, 0.24]} />
        <meshStandardMaterial color="#c4b7a1" roughness={0.94} />
      </mesh>
    </group>
  );
}

/**
 * Portal / arco arquitectónico 3D accesible de uno de los 3 casos.
 */
function EntradaArco3D({
  caso,
  indice,
  esHover,
  onHover,
  onLeave,
  onEntrar,
  tieneReflexion,
}) {
  const { x, y, z, rotacionY } = caso.posicionEntrada3D;
  const luzRef = useRef();
  const romanos = ['I', 'II', 'III'];

  useFrame((_, delta) => {
    if (!luzRef.current) return;
    const target = esHover ? 2.8 : 0.55;
    luzRef.current.intensity = THREE.MathUtils.lerp(luzRef.current.intensity, target, delta * 6);
  });

  return (
    <group
      position={[x, y, z]}
      rotation={[0, rotacionY, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        onHover(caso.id);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'auto';
        onLeave(caso.id);
      }}
      onClick={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'auto';
        onEntrar(caso);
      }}
    >
      {/* Bloque posterior de encaje para evitar que la curvatura o el pentagrama invadan el portal */}
      <mesh position={[0, -0.05, -0.1]}>
        <boxGeometry args={[0.88, 1.0, 0.26]} />
        <meshStandardMaterial color="#e4dac8" roughness={0.9} />
      </mesh>

      {/* Marco sobresaliente del arco accesible */}
      <mesh position={[-0.36, -0.08, 0.1]} castShadow>
        <boxGeometry args={[0.13, 0.92, 0.24]} />
        <meshStandardMaterial color={esHover ? '#f4ebdc' : '#dfd4c2'} roughness={0.86} />
      </mesh>
      <mesh position={[0.36, -0.08, 0.1]} castShadow>
        <boxGeometry args={[0.13, 0.92, 0.24]} />
        <meshStandardMaterial color={esHover ? '#f4ebdc' : '#dfd4c2'} roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.36, 0.1]}>
        <torusGeometry args={[0.36, 0.078, 12, 28, Math.PI]} />
        <meshStandardMaterial color={esHover ? caso.colorAcento : '#cbb99e'} roughness={0.74} />
      </mesh>

      {/* Umbral inferior */}
      <mesh position={[0, -0.54, 0.14]}>
        <boxGeometry args={[0.94, 0.1, 0.34]} />
        <meshStandardMaterial color={esHover ? caso.colorAcento : '#c4b69f'} roughness={0.86} />
      </mesh>

      {/* Vano interior limpio y cálidamente iluminado */}
      <mesh position={[0, -0.08, 0.05]}>
        <boxGeometry args={[0.6, 0.88, 0.08]} />
        <meshStandardMaterial
          color={esHover ? '#4a2e1e' : '#241a13'}
          emissive={caso.colorAcento}
          emissiveIntensity={esHover ? 1.15 : 0.42}
          roughness={0.92}
        />
      </mesh>
      <mesh position={[0, 0.35, 0.095]}>
        <circleGeometry args={[0.3, 24, 0, Math.PI]} />
        <meshStandardMaterial
          color={esHover ? '#4a2e1e' : '#241a13'}
          emissive={caso.colorAcento}
          emissiveIntensity={esHover ? 1.15 : 0.42}
        />
      </mesh>

      {/* Luz cálida interior */}
      <pointLight
        ref={luzRef}
        position={[0, 0.02, 0.4]}
        color={caso.colorAcento}
        distance={3.4}
        intensity={0.55}
      />

      {/* Etiqueta 3D nativa (Sprite) siempre visible para I · Jennifer, II · Manuel y III · Nataly */}
      <EtiquetaTorre3D
        romano={romanos[indice]}
        nombre={caso.seudonimo}
        colorAcento={caso.colorAcento}
        activo={esHover}
        tieneReflexion={tieneReflexion}
        position={[0, 0.88, 0.24]}
      />
    </group>
  );
}

/**
 * Revelación sutil del objeto 3D del sujeto en el fondo (detrás de un velo translúcido)
 * al pasar el cursor o enfocar una entrada desde el exterior.
 */
function RevelacionFondoObjeto3D({ casoHover }) {
  const contRef = useRef();
  const luzFondoRef = useRef();

  useFrame((_, delta) => {
    if (!contRef.current) return;
    const escalaObjetivo = casoHover ? 1 : 0.72;
    const s = THREE.MathUtils.lerp(contRef.current.scale.x, escalaObjetivo, delta * 3.5);
    contRef.current.scale.setScalar(s);

    if (luzFondoRef.current) {
      const targetInt = casoHover ? 2.5 : 0;
      luzFondoRef.current.intensity = THREE.MathUtils.lerp(
        luzFondoRef.current.intensity,
        targetInt,
        delta * 4
      );
    }
  });

  if (!casoHover) return null;

  return (
    <group position={[0, 0.85, -4.9]}>
      <mesh position={[0, 0, 1.4]}>
        <planeGeometry args={[12, 9.5]} />
        <meshStandardMaterial
          color="#ebe3d5"
          transparent
          opacity={0.44}
          roughness={1}
          depthWrite={false}
        />
      </mesh>

      <pointLight
        ref={luzFondoRef}
        position={[0, 0.5, 0.9]}
        color={casoHover.colorAcento}
        distance={11}
        intensity={0}
      />

      <group ref={contRef}>
        <Objeto3D
          key={casoHover.id}
          forma={casoHover.formaObjetoSujeto3D}
          modoVelo
          colorAcento={casoHover.colorAcento}
          escala={3.05}
        />
      </group>
    </group>
  );
}

/**
 * Volumen arquitectónico principal de la Torre de Babel en yeso blanco desgastado
 * con pentagrama pintado, múltiples entradas ciegas distribuidas por los 3 niveles
 * y las 3 entradas accesibles bien espaciadas entre ellas.
 */
function VolumenTorreBabel({
  casos,
  hoveredId,
  onHover,
  onLeave,
  onEntrar,
  reflexiones,
}) {
  const { map, bumpMap } = useMemo(() => obtenerTexturaYesoPentagrama(), []);
  const grupoTorre = useRef();

  // Entradas ciegas/cerradas distribuidas alrededor de los 3 niveles evitando los ángulos de los 3 casos
  const entradasCerradas = useMemo(() => {
    const lista = [];
    const niveles = [
      { radio: 2.74, y: -2.02, cantidad: 8, escala: 0.95, anguloOcupado: -0.58 },
      { radio: 2.26, y: 0.08, cantidad: 7, escala: 0.86, anguloOcupado: 0.57 },
      { radio: 1.76, y: 2.02, cantidad: 6, escala: 0.78, anguloOcupado: -0.12 },
    ];

    niveles.forEach((niv, nIdx) => {
      for (let i = 0; i < niv.cantidad; i++) {
        if (i === 0) continue; // índice 0 reservado para el arco del caso
        const ang = niv.anguloOcupado + (i / niv.cantidad) * Math.PI * 2;
        lista.push({
          key: `cerrada-${nIdx}-${i}`,
          radio: niv.radio,
          y: niv.y,
          angulo: ang,
          escala: niv.escala,
        });
      }
    });
    return lista;
  }, []);

  useFrame(({ clock }) => {
    if (!grupoTorre.current || hoveredId) return;
    grupoTorre.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.12) * 0.07;
  });

  const materialYeso = {
    map,
    bumpMap,
    bumpScale: 0.055,
    color: '#f7f2e8',
    roughness: 0.92,
    metalness: 0.02,
  };

  return (
    <group ref={grupoTorre} position={[0, -0.35, 0]}>
      {/* Basamento escalonado */}
      <mesh position={[0, -3.15, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[3.15, 3.45, 0.55, 36]} />
        <meshStandardMaterial color="#d8cebc" roughness={0.95} />
      </mesh>

      {/* NIVEL I — Base */}
      <mesh position={[0, -1.9, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.52, 2.86, 2.05, 42]} />
        <meshStandardMaterial {...materialYeso} />
      </mesh>
      <PentagramaAnillo3D radio={2.69} yCentro={-1.92} inclinacion={0.032} />
      <mesh position={[0, -0.84, 0]} castShadow>
        <cylinderGeometry args={[2.62, 2.66, 0.16, 42]} />
        <meshStandardMaterial color="#dfd6c5" roughness={0.9} />
      </mesh>

      {/* NIVEL II — Galería */}
      <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.04, 2.38, 1.9, 42]} />
        <meshStandardMaterial {...materialYeso} />
      </mesh>
      <PentagramaAnillo3D radio={2.21} yCentro={0.14} inclinacion={-0.035} />
      <mesh position={[0, 1.12, 0]} castShadow>
        <cylinderGeometry args={[2.14, 2.18, 0.15, 42]} />
        <meshStandardMaterial color="#dfd6c5" roughness={0.9} />
      </mesh>

      {/* NIVEL III — Claustro */}
      <mesh position={[0, 2.08, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.54, 1.88, 1.82, 40]} />
        <meshStandardMaterial {...materialYeso} />
      </mesh>
      <PentagramaAnillo3D radio={1.71} yCentro={2.08} inclinacion={0.038} />
      <mesh position={[0, 3.0, 0]} castShadow>
        <cylinderGeometry args={[1.64, 1.66, 0.14, 40]} />
        <meshStandardMaterial color="#dfd6c5" roughness={0.9} />
      </mesh>

      {/* CÚSPIDE INCONCLUSA */}
      <group position={[0, 3.42, 0]}>
        <mesh position={[-0.45, 0.04, 0.25]} castShadow>
          <boxGeometry args={[0.76, 0.72, 0.72]} />
          <meshStandardMaterial {...materialYeso} />
        </mesh>
        <mesh position={[0.42, -0.08, -0.18]} castShadow>
          <boxGeometry args={[0.72, 0.48, 0.85]} />
          <meshStandardMaterial {...materialYeso} />
        </mesh>
        <mesh position={[0.05, 0.18, -0.45]} castShadow>
          <boxGeometry args={[0.64, 0.96, 0.52]} />
          <meshStandardMaterial {...materialYeso} />
        </mesh>

        {/* Andamio y grúa inconclusa */}
        <group position={[0.55, 0.56, 0.28]}>
          <mesh position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.025, 0.028, 1.15, 8]} />
            <meshStandardMaterial color="#4e4338" roughness={0.8} />
          </mesh>
          <mesh position={[0.38, 0.56, 0]} rotation={[0, 0, -1.18]}>
            <cylinderGeometry args={[0.02, 0.022, 1.1, 8]} />
            <meshStandardMaterial color="#4e4338" roughness={0.8} />
          </mesh>
          <mesh position={[0.8, 0.3, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.65, 6]} />
            <meshStandardMaterial color="#7d7061" roughness={0.7} />
          </mesh>
          <mesh position={[0.8, -0.05, 0]}>
            <boxGeometry args={[0.22, 0.14, 0.18]} />
            <meshStandardMaterial color="#e3dac9" roughness={0.9} />
          </mesh>
        </group>
      </group>

      {/* Múltiples arcos cerrados / ciegos rodeando toda la Torre */}
      {entradasCerradas.map((item) => (
        <EntradaCerrada3D
          key={item.key}
          radio={item.radio}
          y={item.y}
          angulo={item.angulo}
          escala={item.escala}
        />
      ))}

      {/* Las 3 entradas accesibles de los casos distribuidas entre los demás arcos */}
      {casos.map((caso, idx) => (
        <EntradaArco3D
          key={caso.id}
          caso={caso}
          indice={idx}
          esHover={hoveredId === caso.id}
          onHover={onHover}
          onLeave={onLeave}
          onEntrar={onEntrar}
          tieneReflexion={Boolean(reflexiones[caso.id]?.trim())}
        />
      ))}
    </group>
  );
}

/**
 * Controlador de cámara alejada para mostrar la torre completa desde el inicio.
 */
function CamaraTorre({ casoEntrando }) {
  const { camera } = useThree();
  const controlsRef = useRef();

  useFrame((_, delta) => {
    if (casoEntrando) {
      const { x, y, z } = casoEntrando.posicionEntrada3D;
      const destinoCam = new THREE.Vector3(x * 1.48, y - 0.1, z * 1.48 + 1.2);
      camera.position.lerp(destinoCam, delta * 3.8);
      if (controlsRef.current) {
        controlsRef.current.target.lerp(new THREE.Vector3(x, y - 0.35, z), delta * 4.5);
        controlsRef.current.update();
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableZoom={true}
      minDistance={9.2}
      maxDistance={21}
      minPolarAngle={Math.PI * 0.28}
      maxPolarAngle={Math.PI * 0.53}
      dampingFactor={0.06}
      enableDamping
      enabled={!casoEntrando}
      target={[0, 0.35, 0]}
    />
  );
}

export default function TorreExterior3D({
  casos,
  hoveredId,
  casoEntrando,
  reflexiones,
  onHover,
  onLeave,
  onEntrar,
}) {
  const casoHover = casos.find((c) => c.id === hoveredId) || null;

  return (
    <div className="relative h-[500px] w-full sm:h-[580px] lg:h-[630px]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0.3, 1.1, 14.8], fov: 40 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={['#e9e1d3']} />
        <fog attach="fog" args={['#e9e1d3', 17, 34]} />

        <ambientLight intensity={0.8} color="#f8f2e7" />
        <directionalLight
          position={[8, 12, 9]}
          intensity={1.35}
          color="#fff6e6"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0004}
        />
        <directionalLight position={[-6, 4, -5]} intensity={0.45} color="#cbd6de" />

        <Suspense fallback={null}>
          <RevelacionFondoObjeto3D casoHover={casoHover} />

          <VolumenTorreBabel
            casos={casos}
            hoveredId={hoveredId}
            onHover={onHover}
            onLeave={onLeave}
            onEntrar={onEntrar}
            reflexiones={reflexiones}
          />

          <ContactShadows
            position={[0, -3.77, 0]}
            opacity={0.34}
            scale={16}
            blur={2.4}
            far={6}
            color="#3d342a"
          />
        </Suspense>

        <CamaraTorre casoEntrando={casoEntrando} />
      </Canvas>
    </div>
  );
}
