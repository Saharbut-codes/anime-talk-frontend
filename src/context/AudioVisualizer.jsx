/*import React, { useRef, useEffect } from 'react';

const AudioVisualizer = ({ audioUrl, isPlaying }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioUrl || !isPlaying) return;

    const audio = new Audio(audioUrl);
    audioRef.current = audio;
    
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const source = audioContext.createMediaElementSource(audio);
    const analyser = audioContext.createAnalyser();
    
    source.connect(analyser);
    analyser.connect(audioContext.destination);
    
    analyser.fftSize = 256;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);
      analyser.getByteFrequencyData(dataArray);
      
      ctx.fillStyle = 'rgba(65, 74, 55, 0.1)';
      ctx.fillRect(0, 0, width, height);
      
      const barWidth = (width / bufferLength) * 2.5;
      let x = 0;
      
      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * height;
        const gradient = ctx.createLinearGradient(0, height, 0, height - barHeight);
        gradient.addColorStop(0, '#99744A');
        gradient.addColorStop(1, '#414A37');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, height - barHeight, barWidth - 1, barHeight);
        x += barWidth;
      }
    };
    
    audio.play();
    draw();
    
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      audio.pause();
      audioContext.close();
    };
  }, [audioUrl, isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      width={300}
      height={60}
      style={{
        width: '100%',
        height: '60px',
        borderRadius: '8px',
        marginTop: '10px',
      }}
    />
  );
};

export default AudioVisualizer;*/