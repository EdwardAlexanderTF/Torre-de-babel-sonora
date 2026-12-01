import { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { obtenerTexturaPiedraInterior } from './texturasProcedurales';
import Objeto3D from './Objetos3D';
import { CartelaPedestal3D } from './Cartela3D';

/**
 * Pedestal físico individual dentro de la galería 3D del pasillo.
 * Renderiza su cartela 3D nativa directamente sobre la cara frontal del pedestal,
 * justo debajo del objeto 3D, garantizando que las 3 se vean siempre y nunca se superpongan.
 */
function Pedestal3D({
  x,
  romano,
  tituloObjeto,
  rolCorto,
  forma3D,
  colorRol,
  seleccionado,
  reproduciendo,
  pendiente,
  onClick,
  texturaPiedra,
}) {
  const [hover, setHover] = useState(false);
  const focoRef = useRef();

  useFrame((_, delta) => {
    if (!focoRef.current) return;
    const intensidadObjetivo = reproduciendo ? 3.2 : seleccionado || hover ? 2.1 : 0.7;
    focoRef.current.intensity = THREE.MathUtils.lerp(
      focoRef.current.intensity,
      intensidadObjetivo,
      delta * 5
    );
  });

  const activo = hover || seleccionado || reproduciendo;
  const estadoTexto = pendiente
    ? 'Audio pendiente'
    : reproduciendo
      ? '● Sonando'
      : 'Clic para abrir';

  return (
    <group
      position={[x, 0, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        setHover(true);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'auto';
        setHover(false);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {/* Luz puntual cenital que ilumina el objeto sobre su pedestal */}
      <pointLight
        ref={focoRef}
        position={[0, 2.35, 0.7]}
        color={reproduciendo ? colorRol : '#fff4e0'}
        distance={5.5}
        intensity={0.7}
      />

      {/* Objeto 3D modelado flotando sobre el pedestal */}
      <group position={[0, 0.78, 0]}>
        <Objeto3D
          forma={forma3D}
          activo={activo}
          reproduciendo={reproduciendo}
          colorAcento={colorRol}
          escala={0.86}
        />
      </group>

      {/* PEDESTAL FÍSICO DE PIEDRA CALIZA ESCALONADA */}
      <mesh position={[0, -0.04, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.18, 0.1, 1.18]} />
        <meshStandardMaterial
          map={texturaPiedra}
          color={activo ? '#f4ede0' : '#e5dccb'}
          roughness={0.86}
        />
      </mesh>
      <mesh position={[0, -0.11, 0]}>
        <boxGeometry args={[1.08, 0.035, 1.08]} />
        <meshStandardMaterial
          color={colorRol}
          roughness={0.42}
          metalness={0.48}
          emissive={reproduciendo ? colorRol : '#000000'}
          emissiveIntensity={reproduciendo ? 0.5 : 0}
        />
      </mesh>
      <mesh position={[0, -0.82, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.96, 1.38, 0.96]} />
        <meshStandardMaterial map={texturaPiedra} color="#dfd6c5" roughness={0.92} />
      </mesh>
      <mesh position={[0, -1.56, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.24, 0.14, 1.24]} />
        <meshStandardMaterial color="#cdc1ad" roughness={0.95} />
      </mesh>

      {/* Cartela museográfica 3D nativa adherida a la cara frontal del pedestal, justo debajo del objeto */}
      <CartelaPedestal3D
        romano={romano}
        rolCorto={rolCorto}
        tituloObjeto={tituloObjeto}
        estadoTexto={estadoTexto}
        colorRol={colorRol}
        activo={seleccionado || reproduciendo}
        position={[0, -0.48, 0.495]}
      />
    </group>
  );
}

/**
 * Arquitectura interior de la galería: muro de fondo con 3 nichos rebajados,
 * suelo de piedra travertino y pentagrama pintado a lo largo del muro.
 */
function ArquitecturaGaleria({ texturaPiedra }) {
  return (
    <group>
      {/* Suelo del pasillo */}
      <mesh position={[0, -1.64, 0.6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 13]} />
        <meshStandardMaterial map={texturaPiedra} color="#d8cebc" roughness={0.92} />
      </mesh>

      {/* Muro de fondo del pasillo */}
      <mesh position={[0, 1.35, -2.25]} receiveShadow>
        <planeGeometry args={[18, 8]} />
        <meshStandardMaterial map={texturaPiedra} color="#e6ded0" roughness={0.95} />
      </mesh>

      {/* Muros laterales amplios */}
      <mesh position={[-6.5, 1.35, 1.1]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial map={texturaPiedra} color="#ded5c4" roughness={0.96} />
      </mesh>
      <mesh position={[6.5, 1.35, 1.1]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial map={texturaPiedra} color="#ded5c4" roughness={0.96} />
      </mesh>

      {/* 3 Nichos arquitectónicos alineados detrás de los 3 pedestales */}
      {[-2.65, 0, 2.65].map((nx, idx) => (
        <group key={idx} position={[nx, 0.35, -2.18]}>
          <mesh position={[-0.95, -0.25, 0.05]}>
            <boxGeometry args={[0.12, 3.25, 0.14]} />
            <meshStandardMaterial color="#d2c6b2" roughness={0.92} />
          </mesh>
          <mesh position={[0.95, -0.25, 0.05]}>
            <boxGeometry args={[0.12, 3.25, 0.14]} />
            <meshStandardMaterial color="#d2c6b2" roughness={0.92} />
          </mesh>
          <mesh position={[0, 1.35, 0.05]}>
            <torusGeometry args={[0.95, 0.065, 10, 32, Math.PI]} />
            <meshStandardMaterial color="#d2c6b2" roughness={0.92} />
          </mesh>
          <mesh position={[0, -0.15, 0]}>
            <planeGeometry args={[1.82, 3.2]} />
            <meshStandardMaterial color="#d5cab7" roughness={0.97} />
          </mesh>
        </group>
      ))}

      {/* Cinco líneas finas de pentagrama pintadas a lo largo del muro del fondo */}
      {[-0.24, -0.12, 0, 0.12, 0.24].map((dy, i) => (
        <mesh key={i} position={[0, 2.6 + dy, -2.16]}>
          <boxGeometry args={[12.8, 0.012, 0.01]} />
          <meshBasicMaterial color="#4e453b" transparent opacity={0.35} />
        </mesh>
      ))}
    </group>
  );
}

export default function PasilloInterior3D({
  caso,
  estacionesMeta,
  estacionSeleccionada,
  audios,
  onActivarEstacion,
}) {
  const { map: texturaPiedra } = useMemo(() => obtenerTexturaPiedraInterior(), []);

  const posicionesX = [-2.65, 0, 2.65];
  const formasPorKey = {
    sujeto: caso.formaObjetoSujeto3D,
    compositor: caso.formaObjetoCompositor3D,
    ia: caso.formaObjetoIA3D,
  };

  return (
    <div className="relative h-[390px] w-full sm:h-[440px] lg:h-[470px]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.6, 9.2], fov: 40 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={['#e5ddd0']} />
        <fog attach="fog" args={['#e5ddd0', 13, 24]} />

        <ambientLight intensity={0.76} color="#faf4e8" />
        <directionalLight
          position={[4, 7.5, 6]}
          intensity={1.15}
          color="#fff7e8"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0004}
        />
        <directionalLight position={[-4.5, 4, 3.5]} intensity={0.38} color="#d4dee6" />

        <Suspense fallback={null}>
          <ArquitecturaGaleria texturaPiedra={texturaPiedra} />

          {estacionesMeta.map((meta, idx) => {
            const objeto = caso[meta.propiedad];
            const audioInfo = audios[meta.key];

            return (
              <Pedestal3D
                key={meta.key}
                x={posicionesX[idx]}
                romano={meta.romano}
                tituloObjeto={objeto.nombreObjeto}
                rolCorto={meta.rolCorto}
                forma3D={formasPorKey[meta.key]}
                colorRol={meta.colorHex}
                seleccionado={estacionSeleccionada === meta.key}
                reproduciendo={audioInfo.isPlaying}
                pendiente={audioInfo.estado === 'pendiente'}
                onClick={() => onActivarEstacion(meta)}
                texturaPiedra={texturaPiedra}
              />
            );
          })}

          <ContactShadows
            position={[0, -1.62, 0]}
            opacity={0.32}
            scale={14}
            blur={2.1}
            far={4}
            color="#352e26"
          />
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={5.8}
          maxDistance={12.8}
          minAzimuthAngle={-Math.PI * 0.2}
          maxAzimuthAngle={Math.PI * 0.2}
          minPolarAngle={Math.PI * 0.32}
          maxPolarAngle={Math.PI * 0.52}
          dampingFactor={0.06}
          enableDamping
          target={[0, -0.06, 0]}
        />
      </Canvas>
    </div>
  );
}
