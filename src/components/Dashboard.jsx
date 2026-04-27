import React, { useState, useEffect, useRef, useCallback } from 'react';
import { generateVideo, getPreviewUrl, getFinalUrl } from '../services/api';
import { useJobPolling } from '../hooks/useJobPolling';
import { useTheme } from '../context/ThemeContext';
import './Dashboard.css';

function Dashboard({ token, onLogout }) {
  const { darkMode, toggleDarkMode } = useTheme();
  
  // Professional color palette
  const colors = {
    primary: "#6366f1",    // Indigo
    secondary: "#8b5cf6",  // Purple
    accent: "#06b6d4",     // Cyan
    dark: "#1e1b4b",
    light: "#f8fafc",
    success: "#10b981",
    warning: "#f59e0b",
    error: "#ef4444"
  };

  // State variables
  const [image, setImage] = useState(null);
  const [audio, setAudio] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [audioName, setAudioName] = useState('');
  const [jobId, setJobId] = useState(null);
  const [currentStatus, setCurrentStatus] = useState('');
  const [progress, setProgress] = useState(0);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [finalUrl, setFinalUrl] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [imageMode, setImageMode] = useState('upload');
  const [camActive, setCamActive] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  // Refs
  const imageInputRef = useRef();
  const audioInputRef = useRef();
  const videoRef = useRef();
  const canvasRef = useRef();
  const streamRef = useRef();

  useEffect(() => {
    const savedJobId = localStorage.getItem('currentJobId');
    if (savedJobId) {
      setJobId(savedJobId);
      setIsGenerating(true);
    }
  }, []);

  const handleStatusChange = useCallback((status, newProgress) => {
    setCurrentStatus(status);
    setProgress(newProgress);
  }, []);

  const handleComplete = useCallback((completedJobId) => {
    setIsGenerating(false);
    setFinalUrl(getFinalUrl(completedJobId));
    localStorage.removeItem('currentJobId');
  }, []);

  const handleError = useCallback((errMsg) => {
    setError(errMsg);
    setIsGenerating(false);
    localStorage.removeItem('currentJobId');
  }, []);

  useJobPolling(jobId, handleStatusChange, handleComplete, handleError);

  const handleImageUpload = (file) => {
    if (!file) return;
    if (file.type.startsWith('image/')) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
      setError('');
    } else {
      setError('Please upload a valid image file (JPG, PNG)');
    }
  };

  const handleAudioUpload = (file) => {
    if (!file) return;
    if (file.type.startsWith('audio/')) {
      setAudio(file);
      setAudioName(file.name);
      setError('');
    } else {
      setError('Please upload a valid audio file (MP3, WAV)');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) handleImageUpload(file);
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCamActive(true);
    } catch {
      alert("Camera not accessible");
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach(t => t.stop());
    setCamActive(false);
  };

  const capturePhoto = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0);
    canvas.toBlob((blob) => {
      const file = new File([blob], "webcam_capture.png", { type: "image/png" });
      setImage(file);
      setImagePreview(URL.createObjectURL(blob));
      stopCamera();
      setCamActive(false);
    });
  };

  const handleGenerate = async () => {
    if (!image || !audio) {
      setError('Please upload both image and audio');
      return;
    }

    setIsGenerating(true);
    setError('');
    setProgress(0);
    setPreviewUrl(null);
    setFinalUrl(null);

    try {
      const response = await generateVideo(image, audio);
      setJobId(response.job_id);
      localStorage.setItem('currentJobId', response.job_id);
    } catch (err) {
      setError('Failed to start generation');
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setAudio(null);
    setImagePreview(null);
    setAudioName('');
    setJobId(null);
    setPreviewUrl(null);
    setFinalUrl(null);
    setIsGenerating(false);
    setCurrentStatus('');
    setProgress(0);
    setError('');
    localStorage.removeItem('currentJobId');
  };

  const getStatusMessage = () => {
    const messages = {
      'started': 'Initializing AI models...',
      'running_sadtalker': '🎨 Generating talking head video... (~1 hour)',
      'sadtalker_completed': '✅ Preview ready! Applying anime style...',
      'running_animegan': '🎭 Transforming to anime style... (~7 min)',
      'completed': '🎉 Complete! Your masterpiece is ready!'
    };
    return messages[currentStatus] || (currentStatus ? 'Processing...' : '');
  };

  useEffect(() => {
    if (currentStatus === 'sadtalker_completed' && jobId) {
      setPreviewUrl(getPreviewUrl(jobId));
    }
  }, [currentStatus, jobId]);

  const canGenerate = image && audio && !isGenerating;

  return (
    <div className={`app-container ${darkMode ? 'dark' : 'light'}`}>
      {/* Professional Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand">
            <div className="brand-icon">🎭</div>
            <span className="brand-name">Talkify</span>
          </div>
          
          <div className="nav-menu">
            <a href="#features" className="nav-item">Features</a>
            <a href="#how-it-works" className="nav-item">How it Works</a>
            <a href="#try-it" className="nav-item">Try Demo</a>
          </div>
          
          <div className="nav-actions">
            <button onClick={toggleDarkMode} className="theme-toggle">
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button onClick={onLogout} className="logout-btn">
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            AI-Powered Animation
          </div>
          <h1 className="hero-title">
            Bring Your Photos<br />
            <span className="gradient-text">to Life with AI</span>
          </h1>
          <p className="hero-description">
            Transform static portraits into captivating animated videos with our advanced AI technology.
            Just upload a photo, add any audio, and watch the magic happen.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => document.getElementById('try-it').scrollIntoView({ behavior: 'smooth' })}>
              Get Started
              <span className="btn-icon">→</span>
            </button>
            <button className="btn-secondary" onClick={() => document.getElementById('how-it-works').scrollIntoView({ behavior: 'smooth' })}>
              Watch Demo
            </button>
          </div>
          
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-value">1M+</span>
              <span className="stat-label">Videos Created</span>
            </div>
            <div className="stat">
              <span className="stat-value">4.9</span>
              <span className="stat-label">User Rating</span>
            </div>
            <div className="stat">
              <span className="stat-value">50+</span>
              <span className="stat-label">Languages</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
           {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="section-header" data-aos="fade-down">
            <span className="section-badge">WHY CHOOSE US</span>
            <h2 className="section-title">Powerful Features for<br />Stunning Results</h2>
          </div>
          
          <div className="features-grid">
            <div className="feature-card" data-aos="fade-up" data-aos-delay="100">
              <div className="feature-icon">🎨</div>
              <h3>AI-Powered Animation</h3>
              <p>State-of-the-art deep learning models for realistic lip-sync and facial expressions.</p>
            </div>
            <div className="feature-card" data-aos="fade-up" data-aos-delay="200">
              <div className="feature-icon">⚡</div>
              <h3>Real-Time Processing</h3>
              <p>Fast and efficient processing with real-time progress updates.</p>
            </div>
            <div className="feature-card" data-aos="fade-up" data-aos-delay="300">
              <div className="feature-icon">🎵</div>
              <h3>Any Audio Support</h3>
              <p>Upload any MP3 or WAV file - music, speech, or any audio you want.</p>
            </div>
            <div className="feature-card" data-aos="fade-up" data-aos-delay="400">
              <div className="feature-icon">📱</div>
              <h3>HD Quality Output</h3>
              <p>High-resolution output with professional-grade video quality.</p>
            </div>
          </div>
        </div>
      </section>
           {/* How It Works Section */}
      <section id="how-it-works" className="how-section">
        <div className="container">
          <div className="section-header" data-aos="fade-down">
            <span className="section-badge">SIMPLE PROCESS</span>
            <h2 className="section-title">Create in Three<br />Easy Steps</h2>
          </div>
          
          <div className="steps-container">
            <div className="step" data-aos="fade-right" data-aos-duration="1000">
              <div className="step-number">01</div>
              <div className="step-icon">🖼️</div>
              <h3>Upload Your Photo</h3>
              <p>Choose a clear portrait photo or capture one with your camera</p>
            </div>
            <div className="step-line" data-aos="fade-in"></div>
            <div className="step" data-aos="zoom-in" data-aos-duration="1000">
              <div className="step-number">02</div>
              <div className="step-icon">🎵</div>
              <h3>Add Your Audio</h3>
              <p>Upload an audio file - speech, song, or any sound you like</p>
            </div>
            <div className="step-line" data-aos="fade-in"></div>
            <div className="step" data-aos="fade-left" data-aos-duration="1000">
              <div className="step-number">03</div>
              <div className="step-icon">✨</div>
              <h3>Generate & Share</h3>
              <p>Let AI work its magic and download your animated video</p>
            </div>
          </div>
        </div>
      </section>
          
          
                 {/* Who Uses This Section */}
      <section className="users-section">
        <div className="container">
          <div className="section-header" data-aos="fade-down">
            <span className="section-badge">WHO USES THIS</span>
            <h2 className="section-title">
              Trusted by Creators<br />
              <span className="gradient-text">Worldwide</span>
            </h2>
            <p className="section-subtitle" data-aos="fade-up" data-aos-delay="100">
              Turn static visuals into engaging stories by adding motion, depth, and cinematic flow—
              animate a picture to bring still images to life and capture attention from the very first frame.
            </p>
          </div>

          <div className="users-grid">
            <div className="user-card" data-aos="flip-up" data-aos-delay="100">
              <div className="user-number">01</div>
              <div className="user-icon">📊</div>
              <h3>Digital Marketers</h3>
              <p>Boost click-through rates by animating product photos or ad creatives.</p>
            </div>

            <div className="user-card" data-aos="flip-up" data-aos-delay="150">
              <div className="user-number">02</div>
              <div className="user-icon">🎬</div>
              <h3>Content Creators</h3>
              <p>Make shorts, memes, or TikTok loops from a single illustration.</p>
            </div>

            <div className="user-card" data-aos="flip-up" data-aos-delay="200">
              <div className="user-number">03</div>
              <div className="user-icon">🛍️</div>
              <h3>eCommerce Sellers</h3>
              <p>Showcase product features with 360° spins and zoom-ins that grab attention.</p>
            </div>

            <div className="user-card" data-aos="flip-up" data-aos-delay="250">
              <div className="user-number">04</div>
              <div className="user-icon">📸</div>
              <h3>Photographers & Artists</h3>
              <p>Bring portfolio pieces to life with subtle animations and transitions.</p>
            </div>

            <div className="user-card" data-aos="flip-up" data-aos-delay="300">
              <div className="user-number">05</div>
              <div className="user-icon">📚</div>
              <h3>Educators</h3>
              <p>Create engaging visual content for students and presentations.</p>
            </div>

            <div className="user-card" data-aos="flip-up" data-aos-delay="350">
              <div className="user-number">06</div>
              <div className="user-icon">🎉</div>
              <h3>Just for Fun</h3>
              <p>Create memorable animated memories with friends and family.</p>
            </div>
          </div>
        </div>
      </section>
           {/* Try It Section */}
      <section id="try-it" className="tryit-section">
        <div className="container">
          <div className="section-header" data-aos="fade-down">
            <span className="section-badge">TRY IT NOW</span>
            <h2 className="section-title">Experience the Magic<br />Yourself</h2>
          </div>
          
          <div className="creator-card" data-aos="zoom-in-up" data-aos-duration="1000">
            <div className="creator-grid">
              {/* Image Upload */}
              <div className="creator-column" data-aos="fade-right" data-aos-delay="200">
                <div className="column-header">
                  <span className="column-step">STEP 1</span>
                  <h3>Choose Image</h3>
                </div>
                
                <div className="upload-area" onClick={() => imageInputRef.current.click()}
                  onDrop={handleDrop}
                  onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}>
                  <input ref={imageInputRef} type="file" accept="image/*" style={{ display: "none" }}
                    onChange={e => handleImageUpload(e.target.files[0])} />
                  
                  {imagePreview ? (
                    <div className="upload-preview">
                      <img src={imagePreview} alt="Preview" />
                      <button className="remove-btn" onClick={e => { e.stopPropagation(); setImage(null); setImagePreview(null); }}>✕</button>
                    </div>
                  ) : (
                    <div className="upload-placeholder">
                      <div className="placeholder-icon">📸</div>
                      <p>Click or drag image here</p>
                      <small>JPG, PNG up to 10MB</small>
                    </div>
                  )}
                </div>
                
                <div className="image-options">
                  <button className={`option-btn ${imageMode === 'upload' ? 'active' : ''}`} 
                    onClick={() => setImageMode('upload')}>Upload</button>
                  <button className={`option-btn ${imageMode === 'camera' ? 'active' : ''}`} 
                    onClick={() => { setImageMode('camera'); startCamera(); }}>Take Photo</button>
                </div>
                
                {imageMode === 'camera' && camActive && (
                  <div className="camera-preview">
                    <video ref={videoRef} autoPlay playsInline />
                    <canvas ref={canvasRef} style={{ display: 'none' }} />
                    <button className="capture-btn" onClick={capturePhoto}>Capture</button>
                  </div>
                )}
              </div>
              
              {/* Audio Upload */}
              <div className="creator-column" data-aos="fade-left" data-aos-delay="200">
                <div className="column-header">
                  <span className="column-step">STEP 2</span>
                  <h3>Add Audio</h3>
                </div>
                
                <div className="upload-area" onClick={() => audioInputRef.current.click()}>
                  <input ref={audioInputRef} type="file" accept="audio/*" style={{ display: "none" }}
                    onChange={e => handleAudioUpload(e.target.files[0])} />
                  
                  {audio ? (
                    <div className="audio-preview">
                      <div className="audio-icon">🎵</div>
                      <div className="audio-info">
                        <p>{audioName}</p>
                        <audio controls src={URL.createObjectURL(audio)} />
                      </div>
                      <button className="remove-btn" onClick={e => { e.stopPropagation(); setAudio(null); setAudioName(''); }}>✕</button>
                    </div>
                  ) : (
                    <div className="upload-placeholder">
                      <div className="placeholder-icon">🎧</div>
                      <p>Click to upload audio</p>
                      <small>MP3, WAV up to 20MB</small>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Status Indicators */}
            <div className="status-indicators" data-aos="fade-up" data-aos-delay="300">
              <div className={`status-dot ${image ? 'active' : ''}`}>
                <span className="dot"></span>
                <span>Image {image ? '✓ Ready' : 'Required'}</span>
              </div>
              <div className={`status-dot ${audio ? 'active' : ''}`}>
                <span className="dot"></span>
                <span>Audio {audio ? '✓ Ready' : 'Required'}</span>
              </div>
            </div>
            
            {error && <div className="error-alert" data-aos="fade-in">{error}</div>}
            
            {/* Generate Button */}
            {!isGenerating && !finalUrl && (
              <button className={`generate-btn ${canGenerate ? 'active' : ''}`} 
                disabled={!canGenerate} onClick={handleGenerate}
                data-aos="zoom-in" data-aos-delay="400">
                <span>✨ Generate Animation</span>
                {canGenerate && <span className="btn-arrow">→</span>}
              </button>
            )}
            
            {/* Progress */}
            {isGenerating && !finalUrl && (
              <div className="progress-container" data-aos="fade-up">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progress}%` }}>
                    <span>{progress}%</span>
                  </div>
                </div>
                <p className="progress-status">{getStatusMessage()}</p>
                <div className="job-id">
                  <code>Job ID: {jobId}</code>
                  <button onClick={() => navigator.clipboard.writeText(jobId)}>Copy</button>
                </div>
              </div>
            )}
            
            {/* Preview */}
            {previewUrl && !finalUrl && (
              <div className="preview-container" data-aos="fade-up">
                <h4>🎬 Preview (Talking Video)</h4>
                <video src={previewUrl} controls />
                <p className="preview-note">Anime style being applied...</p>
              </div>
            )}
            
            {/* Final Result */}
            {finalUrl && (
              <div className="result-container" data-aos="zoom-in">
                <div className="result-header">
                  <span className="success-icon">✅</span>
                  <h3>Your Video is Ready!</h3>
                </div>
                <video src={finalUrl} controls />
                <div className="result-actions">
                  <a href={finalUrl} download className="download-btn">Download Video</a>
                  <button onClick={handleReset} className="new-btn">Create New</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-col" data-aos="fade-up" data-aos-delay="100">
              <div className="footer-brand">
                <div className="brand-icon">🎭</div>
                <span>Talkify</span>
              </div>
              <p className="footer-description">
                Transform static portraits into captivating animated videos with AI-powered lip sync technology.
              </p>
              <div className="footer-social">
                <a href="#" className="social-link">📘</a>
                <a href="#" className="social-link">🐦</a>
                <a href="#" className="social-link">📷</a>
                <a href="#" className="social-link">💼</a>
              </div>
            </div>
            
            <div className="footer-col" data-aos="fade-up" data-aos-delay="150">
              <h4>Product</h4>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#how-it-works">How it Works</a></li>
                <li><a href="#try-it">Try Demo</a></li>
                <li><a href="#">Pricing</a></li>
              </ul>
            </div>
            
            <div className="footer-col" data-aos="fade-up" data-aos-delay="200">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
            
            <div className="footer-col" data-aos="fade-up" data-aos-delay="250">
              <h4>Resources</h4>
              <ul>
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Documentation</a></li>
                <li><a href="#">API Reference</a></li>
                <li><a href="#">Status</a></li>
              </ul>
            </div>
            
            <div className="footer-col" data-aos="fade-up" data-aos-delay="300">
              <h4>Legal</h4>
              <ul>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom" data-aos="fade-up" data-aos-delay="350">
            <p>© 2024 Talkify. All rights reserved. Final Year Project</p>
            <p>Built with ❤️ using React & AI</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Dashboard;