import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, ChevronRight } from 'lucide-react';

interface VideoData {
  title: string;
  description: string;
  duration: string;
  thumbnail: string;
  video_url: string;
  category: string;
  highlights?: string[];
}

interface VideosData {
  featured_video: VideoData;
  feature_videos: VideoData[];
}

const VideoHub: React.FC = () => {
  const [videosData, setVideosData] = useState<VideosData | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<VideoData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/data/videos.json')
      .then(response => response.json())
      .then(data => {
        setVideosData(data);
        setSelectedVideo(data.featured_video);
        setIsLoading(false);
      })
      .catch(error => {
        console.error('Error loading videos data:', error);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return (
      <section className="py-24 bg-near-black">
        <div className="container mx-auto px-6">
          <div className="animate-pulse">
            <div className="h-12 bg-dark-surface rounded w-1/3 mb-4"></div>
            <div className="h-96 bg-dark-surface rounded"></div>
          </div>
        </div>
      </section>
    );
  }

  if (!videosData || !selectedVideo) {
    return null;
  }

  return (
    <section className="py-24 bg-near-black relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-phase2-video-accent/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 max-w-[1300px] relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4 px-4 py-2 bg-bg-elevated rounded-full border border-phase2-video-accent/30">
            <Play className="w-4 h-4 text-phase2-video-accent" />
            <span className="text-sm font-medium text-phase2-video-accent uppercase tracking-wider">
              Video Demonstrations
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-text-primary to-phase2-video-accent bg-clip-text text-transparent">
            See L4 Technology in Action
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Watch our multi-head printing system, precision engineering, and AI-powered quality control deliver 
            unmatched performance for professional manufacturing
          </p>
        </div>

        {/* Primary Video Player */}
        <div className="mb-12">
          <div className="bg-dark-surface rounded-2xl overflow-hidden border border-phase2-video-accent/20 shadow-glow-video">
            {/* Video Display Area */}
            <div className="relative bg-pure-black aspect-video max-w-[800px] mx-auto">
              {/* Placeholder for video - in production, this would be a video player */}
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-dark-surface to-pure-black">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-phase2-video-accent/20 border-2 border-phase2-video-accent flex items-center justify-center mx-auto mb-4 hover:bg-phase2-video-accent/30 transition-all cursor-pointer group">
                    <Play className="w-10 h-10 text-phase2-video-accent group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="text-sm text-text-secondary uppercase tracking-wide">{selectedVideo.duration}</div>
                </div>
              </div>
              
              {/* Category Badge */}
              <div className="absolute top-4 left-4 px-3 py-1.5 bg-video-overlay rounded-full border border-phase2-video-accent/40">
                <span className="text-xs font-semibold text-phase2-video-accent uppercase tracking-wide">
                  {selectedVideo.category}
                </span>
              </div>
            </div>

            {/* Video Info */}
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-3">{selectedVideo.title}</h3>
              <p className="text-text-secondary mb-4">{selectedVideo.description}</p>
              
              {selectedVideo.highlights && (
                <div className="flex flex-wrap gap-2">
                  {selectedVideo.highlights.map((highlight, index) => (
                    <div key={index} className="px-3 py-1 bg-phase2-video-accent/10 rounded-full border border-phase2-video-accent/30">
                      <span className="text-xs font-medium text-phase2-video-accent">{highlight}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Video Thumbnails Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {videosData.feature_videos.map((video, index) => {
            const isSelected = selectedVideo.title === video.title;
            
            return (
              <div
                key={index}
                onClick={() => setSelectedVideo(video)}
                className={`group cursor-pointer rounded-xl overflow-hidden transition-all duration-300 ${
                  isSelected 
                    ? 'ring-2 ring-phase2-video-accent shadow-glow-video' 
                    : 'hover:shadow-card-hover hover:-translate-y-1'
                }`}
              >
                {/* Thumbnail */}
                <div className="relative bg-dark-surface aspect-video">
                  <div className="absolute inset-0 bg-gradient-to-br from-phase2-video-accent/20 to-pure-black flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-phase2-video-accent/20 border-2 border-phase2-video-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-phase2-video-accent" />
                    </div>
                  </div>
                  
                  {/* Duration Badge */}
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-video-overlay rounded text-xs font-medium text-white">
                    {video.duration}
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-2 left-2 px-2 py-1 bg-video-overlay rounded text-xs font-semibold text-phase2-video-accent uppercase tracking-wide">
                    {video.category}
                  </div>
                </div>

                {/* Video Title */}
                <div className="p-4 bg-dark-surface border-t border-border-subtle">
                  <h4 className="text-sm font-bold text-white mb-1 line-clamp-2 group-hover:text-phase2-video-accent transition-colors">
                    {video.title}
                  </h4>
                  <p className="text-xs text-text-secondary line-clamp-2">{video.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-lg text-text-secondary mb-6">
            Want to see L4 in action at your facility?
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-phase2-video-accent hover:bg-phase2-video-accent/90 text-white rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-glow-video group">
            Schedule Live Demonstration
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default VideoHub;
