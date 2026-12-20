"use client";
import { useState, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize2, Rewind, FastForward } from "lucide-react";

export default function Flipkart() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoElement, setVideoElement] = useState(null);
  const [showControls, setShowControls] = useState(true);

  // Handle video element mount
  const handleVideoMount = (element) => {
    if (!element) return;
    setVideoElement(element);
    
    element.onplay = () => setIsPlaying(true);
    element.onpause = () => setIsPlaying(false);
    element.onvolumechange = () => setIsMuted(element.muted);
    element.ontimeupdate = () => setCurrentTime(element.currentTime);
    element.onloadedmetadata = () => setDuration(element.duration);
  };

  // Mouse movement detection for controls
  useEffect(() => {
    let timeout;
    const resetTimer = () => {
      setShowControls(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setShowControls(false), 3000);
    };

    resetTimer();
    window.addEventListener('mousemove', resetTimer);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('mousemove', resetTimer);
    };
  }, []);

  const togglePlay = () => {
    if (!videoElement) return;
    videoElement.paused ? videoElement.play() : videoElement.pause();
  };

  const toggleMute = () => {
    if (!videoElement) return;
    videoElement.muted = !videoElement.muted;
  };

  const toggleFullscreen = () => {
    const container = document.querySelector('.video-container');
    if (!document.fullscreenElement) {
      container.requestFullscreen().then(() => setIsFullscreen(true));
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false));
    }
  };

  const handleSeek = (e) => {
    if (!videoElement) return;
    const seekTime = (e.nativeEvent.offsetX / e.target.offsetWidth) * duration;
    videoElement.currentTime = seekTime;
  };

  const skip = (seconds) => {
    if (!videoElement) return;
    videoElement.currentTime += seconds;
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <div className="flex flex-col items-center space-y-6 p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold text-gray-800">How to Link Your Platform: Flipkart</h2>
      
      <div className="w-full max-w-4xl bg-white p-1 rounded-xl shadow-lg overflow-hidden">
        <div className="video-container relative w-full aspect-video bg-black rounded-lg overflow-hidden group">
          <video
            ref={handleVideoMount}
            className="w-full h-full object-cover"
            controls={false}
            src="/assets/videos/flipkart-PlatformSetup.mp4"
            playsInline
          />

          {/* Gradient overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${showControls ? 'opacity-100' : ''}`}></div>

          {/* Video Controls */}
          <div className={`absolute bottom-0 left-0 right-0 p-4 space-y-2 transition-all duration-300 ${showControls ? 'translate-y-0' : 'translate-y-full'}`}>
            {/* Progress bar */}
            <div 
              className="h-1.5 w-full bg-gray-600 rounded-full cursor-pointer"
              onClick={handleSeek}
            >
              <div 
                className="h-full bg-teal-700 rounded-full relative"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              >
                <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full"></div>
              </div>
            </div>

            {/* Control buttons */}
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center space-x-4">
                <button 
                  onClick={togglePlay}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
                </button>
                
                <button 
                  onClick={() => skip(-10)}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  <Rewind size={20} />
                </button>
                
                <button 
                  onClick={() => skip(10)}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  <FastForward size={20} />
                </button>
                
                <button 
                  onClick={toggleMute}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
                
                <span className="text-sm font-medium">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>
              
              <button 
                onClick={toggleFullscreen}
                className="p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                {isFullscreen ? <Minimize2 size={20} /> : <Maximize size={20} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-4xl p-6 space-y-4 bg-white rounded-xl shadow-md">
        <h3 className="text-xl font-semibold text-gray-900">Steps to Integrate Flipkart into Unibazar:</h3>
        <div className="space-y-3">
          <p className="text-gray-700 flex items-start">
            <span className="bg-teal-700 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">1</span>
            Login to Unibazar.in using your registered credentials.
          </p>
          <p className="text-gray-700 flex items-start">
            <span className="bg-teal-700 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">2</span>
            Go to Dashboard and click "Link Account."
          </p>
          <p className="text-gray-700 flex items-start">
            <span className="bg-teal-700 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">3</span>
            Select "Connect Flipkart Account" and enter your Flipkart email and password.
          </p>
          <p className="text-gray-700 flex items-start">
            <span className="bg-teal-700 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">4</span>
            Click "Allow" to authorize and complete the integration.
          </p>
        </div>
      </div>
    </div>
  );
}