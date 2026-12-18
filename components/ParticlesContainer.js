// @tsparticles/react v4: engine setup moved from the old init/loaded props
// to <ParticlesProvider init={...}>; children render once the engine is ready.
// Slim bundle: everything used here (links, collisions, repulse, circle) is
// included, without the emitters/absorbers/etc. plugins this config never uses.
import { Particles, ParticlesProvider } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import React, { useCallback } from 'react';

// variant "banner": tuned for the small mobile hero (the page density
// defaults would spawn only ~2 particles at banner size in tsparticles v4,
// where density is width/height based instead of the old `area`).
const ParticlesContainer = ({ variant = 'page' }) => {
  // init (useCallback keeps the reference stable, as the provider requires)
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
  <ParticlesProvider init={particlesInit}>
  <Particles
  className='w-full h-full absolute translate-z-0'
  id='tsparticles'
  options={{
    fullScreen: { enable: false },
    background: {
      color: {
        value: ''
      },
    },
    // 60 is enough for 60Hz displays; 120 doubled the per-frame particle
    // physics cost and competed with click/transition animations.
    fpsLimit: 60,
    interactivity: {
      events: {
        onClick: {
          enable: false,
          mode: 'push',
        },
        onHover: {
          enable: true,
          mode: 'repulse',
        },
        resize: true,
      },
      modes: {
        push: {
          quantity: 90
        },
        repulse: {
          distance: 200,
          duration: 0.4,
        }
      }
    },
    particles: {
      color: {
        value: '#e68e2e',
      },
      links: {
        color : '#f5d393',
        distance: 150,
        enable: true,
        opacity: 0.5,
        width: 1
      },
      collisions: {
        enable: true,
      },
      move: {
        direction: 'none',
        enable: true,
        outModes: {
          default: 'bounce'
        },
        random: false,
        speed: 1,
        straight: false
      },
      number: variant === 'banner'
        ? { density: { enable: true, width: 400, height: 400 }, value: 60 }
        : {
            density: {
              enable: true,
              area: 800
            },
            value: 80
          },
      opacity: {
        value: 0.5,
      },
      shape: {
        type: 'circle'
      },
      size: {
        value: {min: 1, max: 5},
      },
    },
    detectRetina: true
  }}
  />
  </ParticlesProvider>
  );
};

export default ParticlesContainer;
