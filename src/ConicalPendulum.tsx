import React, { useRef, useEffect } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useCurrentFrame, useVideoConfig, AbsoluteFill, Sequence, staticFile } from 'remotion';
import { Audio } from '@remotion/media';
import * as THREE from 'three';

const Pendulum3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = Math.min(frame / (durationInFrames * 0.9), 1);
  const omegaMin = 1.6;
  const omegaMax = 2.4;
  const omega = omegaMin + (omegaMax - omegaMin) * progress;

  const l = 4;
  const g = 9.8;
  const cosTheta = Math.min(Math.max(g / (l * omega * omega), -1), 1);
  const theta = Math.acos(cosTheta);
  const r = l * Math.sin(theta);

  const angle = frame * 0.1;

  const ballX = r * Math.cos(angle);
  const ballZ = r * Math.sin(angle);
  const ballY = -l * Math.cos(theta);

  const lineRef = useRef<THREE.Line>(null);

  useEffect(() => {
    if (lineRef.current) {
      const points = [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(ballX, ballY, ballZ),
      ];
      lineRef.current.geometry.setFromPoints(points);
    }
  }, [ballX, ballY, ballZ]);

  const ballPos = new THREE.Vector3(ballX, ballY, ballZ);
  const originPos = new THREE.Vector3(0, 0, 0);
  const centerPos = new THREE.Vector3(0, ballY, 0);

  const gravityDir = new THREE.Vector3(0, -1, 0);
  const tensionDir = new THREE.Vector3().subVectors(originPos, ballPos).normalize();
  const centripetalDir = new THREE.Vector3().subVectors(centerPos, ballPos).normalize();

  const baseGravityLength = 2;
  const tensionLength = 0.5 + (theta / 1.5) * 4
  const centripetalLength = theta > 0.05 ? 0.0+ (theta / 1.5) * 4 : 0;

  return (
    <group>
      <gridHelper args={[20, 20, 0x444444, 0x222222]} />

      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 1, 32]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[2, 0.5, 2]} />
        <meshStandardMaterial color="#A0522D" />
      </mesh>

      <line ref={lineRef}>
        <bufferGeometry />
        <lineBasicMaterial color="#FFFFFF" linewidth={2} />
      </line>

      <mesh position={[ballX, ballY, ballZ]} castShadow>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#FF6B6B" />
      </mesh>

      {r > 0.1 && (
        <mesh position={[0, ballY, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[r - 0.05, r + 0.05, 64]} />
          <meshBasicMaterial color="#4ECDC4" transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
      )}

      <arrowHelper
        args={[
          gravityDir,
          ballPos,
          baseGravityLength,
          0x00FF00,
          0.3,
          0.2,
        ]}
      />

      <arrowHelper
        args={[
          tensionDir,
          ballPos,
          tensionLength,
          0x0088FF,
          0.3,
          0.2,
        ]}
      />

      {theta > 0.05 && (
        <arrowHelper
          args={[
            centripetalDir,
            ballPos,
            centripetalLength,
            0xFFD700,
            0.3,
            0.2,
          ]}
        />
      )}
    </group>
  );
};

const TextOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = Math.min(frame / (durationInFrames * 0.9), 1);
  const omegaMin = 1.6;
  const omegaMax = 2.4;
  const omega = omegaMin + (omegaMax - omegaMin) * progress;
  const l = 4;
  const g = 9.8;
  const cosTheta = Math.min(Math.max(g / (l * omega * omega), -1), 1);
  const theta = Math.acos(cosTheta);

  const steps = [
    { text: '1. 向心力 Fₙ = mg tan θ', delay: 0 },
    { text: '2. 向心加速度 aₙ = Fₙ/m = g tan θ', delay: 90 },
    { text: '3. 圆周运动半径 r = l sin θ', delay: 180 },
    { text: '4. 由 aₙ = ω²r 可得：cos θ = g/(lω²)', delay: 270 },
    { text: '结论：角速度 ω 增大时，cos θ 减小，θ 增大', delay: 360, isConclusion: true }
  ];

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{
        position: 'absolute',
        top: 40,
        right: 60,
        color: 'white',
        fontFamily: 'Arial, sans-serif',
        textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
        textAlign: 'right'
      }}>
        <div style={{ fontSize: 20, marginBottom: 8, color: '#00FF00' }}>
          G - 重力
        </div>
        <div style={{ fontSize: 20, marginBottom: 8, color: '#0088FF' }}>
          T - 绳子拉力
        </div>
        <div style={{ fontSize: 20, color: '#FFD700' }}>
          Fc - 向心力
        </div>
      </div>

      <div style={{
        position: 'absolute',
        top: 180,
        right: 60,
        color: 'white',
        fontFamily: 'Arial, sans-serif',
        textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
        textAlign: 'right'
      }}>
        <div style={{ fontSize: 22, marginBottom: 10 }}>
          角速度 ω: {omega.toFixed(2)} rad/s
        </div>
        <div style={{ fontSize: 22 }}>
          摆角 θ: {(theta * 180 / Math.PI).toFixed(1)}°
        </div>
      </div>

      <div style={{
        position: 'absolute',
        top: 40,
        left: 60,
        color: 'white',
        fontFamily: 'Courier New, monospace',
        textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
        textAlign: 'left',
        background: 'rgba(0,0,0,0.75)',
        padding: '30px 40px',
        borderRadius: '10px',
        maxWidth: '550px'
      }}>
        <div style={{ fontSize: 30, marginBottom: 25, fontWeight: 'bold', color: '#4ECDC4' }}>
          解题过程
        </div>
        <div style={{ fontSize: 24, lineHeight: 2.5, fontWeight: 'bold' }}>
          {steps.map((step, index) => (
            <Sequence key={index} from={step.delay} layout="none">
              <div style={{
                color: step.isConclusion ? '#00FF00' : '#FFFFFF',
                fontWeight: 'bold',
                opacity: 1
              }}>
                {step.text}
              </div>
            </Sequence>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ConicalPendulum: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <>
      <Audio src={staticFile("conical_pendulum_narration.wav")} />
      <ThreeCanvas width={width} height={height} camera={{ position: [1, 2, 12], fov: 50 }}>
        <color attach="background" args={['#0a0a0a']} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        <Pendulum3D />
      </ThreeCanvas>
      <TextOverlay />
    </>
  );
};
