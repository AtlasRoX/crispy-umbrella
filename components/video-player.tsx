"use client"

import { useState, useRef, useEffect } from "react"
import { Play, Pause, RotateCcw, Video } from "lucide-react"
import type { VideoData } from "@/lib/types"

interface VideoPlayerProps {
  video: VideoData
}

export function VideoPlayer({ video }: VideoPlayerProps) {
  const [currentSegment, setCurrentSegment] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [continuousPlay, setContinuousPlay] = useState(false)
  const playerRef = useRef<any>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // Load YouTube IFrame API
    const tag = document.createElement("script")
    tag.src = "https://www.youtube.com/iframe_api"
    const firstScriptTag = document.getElementsByTagName("script")[0]
    firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag)

    // @ts-ignore
    window.onYouTubeIframeAPIReady = () => {
      // @ts-ignore
      playerRef.current = new window.YT.Player(`player-${video.youtubeId}`, {
        videoId: video.youtubeId,
        playerVars: {
          start: video.timestamps[0].start,
        },
        events: {
          onStateChange: onPlayerStateChange,
        },
      })
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  const onPlayerStateChange = (event: any) => {
    if (event.data === 1) {
      // Playing
      setIsPlaying(true)
      startTimeCheck()
    } else {
      setIsPlaying(false)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }

  const startTimeCheck = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    intervalRef.current = setInterval(() => {
      if (playerRef.current && playerRef.current.getCurrentTime) {
        const currentTime = playerRef.current.getCurrentTime()
        const segment = video.timestamps[currentSegment]

        // Only pause at segment end if continuous play is disabled
        if (!continuousPlay && currentTime >= segment.end) {
          playerRef.current.pauseVideo()
          setIsPlaying(false)
          if (intervalRef.current) {
            clearInterval(intervalRef.current)
          }
        }
      }
    }, 500)
  }

  const playSegment = (index: number) => {
    setCurrentSegment(index)
    const segment = video.timestamps[index]

    if (playerRef.current && playerRef.current.seekTo) {
      playerRef.current.seekTo(segment.start)
      playerRef.current.playVideo()
    }
  }

  const togglePlayPause = () => {
    if (playerRef.current) {
      if (isPlaying) {
        playerRef.current.pauseVideo()
      } else {
        playerRef.current.playVideo()
      }
    }
  }

  const restartSegment = () => {
    const segment = video.timestamps[currentSegment]
    if (playerRef.current && playerRef.current.seekTo) {
      playerRef.current.seekTo(segment.start)
      playerRef.current.playVideo()
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary/10 to-accent-purple/10">
          <Video className="w-5 h-5 text-primary" />
        </div>
        <h4 className="font-bold text-lg text-foreground tracking-tight">Video Tutorial</h4>
      </div>

      <div className="relative aspect-video bg-muted rounded-2xl overflow-hidden border-2 border-border/50 shadow-premium">
        <div id={`player-${video.youtubeId}`} className="w-full h-full"></div>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <button
          onClick={togglePlayPause}
          className="px-5 py-2.5 bg-gradient-to-r from-primary to-accent-purple text-white rounded-xl hover:shadow-glow-primary transition-all duration-300 flex items-center gap-2 font-semibold text-sm shadow-md hover:scale-105"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isPlaying ? "Pause" : "Play"}
        </button>
        <button
          onClick={restartSegment}
          className="px-5 py-2.5 bg-muted hover:bg-muted/80 text-foreground rounded-xl transition-all duration-300 flex items-center gap-2 font-semibold text-sm border border-border/50 hover:border-primary/30 hover:scale-105"
        >
          <RotateCcw className="w-4 h-4" />
          Restart Segment
        </button>
        <button
          onClick={() => setContinuousPlay(!continuousPlay)}
          className={`px-5 py-2.5 rounded-xl transition-all duration-300 flex items-center gap-2 font-semibold text-sm border hover:scale-105 ${continuousPlay
              ? "bg-gradient-to-r from-primary/10 to-accent-purple/10 border-primary/40 text-primary shadow-md"
              : "bg-muted hover:bg-muted/80 text-foreground border-border/50 hover:border-primary/30"
            }`}
        >
          <Video className="w-4 h-4" />
          {continuousPlay ? "Continuous Play ON" : "Segment Mode"}
        </button>
      </div>

      <div className="space-y-3">
        <h5 className="text-sm font-bold text-foreground uppercase tracking-widest flex items-center gap-2">
          <span className="w-1 h-4 bg-gradient-to-b from-primary to-accent-purple rounded-full"></span>
          Video Segments
        </h5>
        <div className="space-y-2.5">
          {video.timestamps.map((timestamp, i) => (
            <button
              key={i}
              onClick={() => playSegment(i)}
              className={`w-full text-left p-4 rounded-xl transition-all duration-300 border ${i === currentSegment
                ? "bg-gradient-to-r from-primary/10 to-accent-purple/10 border-primary/40 shadow-md"
                : "bg-card hover:bg-muted/50 border-border/50 hover:border-primary/20 hover:shadow-sm"
                }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-lg">
                      {formatTime(timestamp.start)} - {formatTime(timestamp.end)}
                    </span>
                  </div>
                  <h6 className="text-sm font-bold text-foreground mb-1.5">{timestamp.label}</h6>
                  <p className="text-xs text-muted-foreground leading-relaxed">{timestamp.description}</p>
                </div>
                {i === currentSegment && isPlaying && (
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <div className="absolute inset-0 w-2.5 h-2.5 bg-primary rounded-full blur-sm animate-pulse"></div>
                      <div className="relative w-2.5 h-2.5 bg-primary rounded-full shadow-glow-primary" />
                    </div>
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function formatTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = Math.floor(seconds % 60)

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }
  return `${minutes}:${secs.toString().padStart(2, "0")}`
}
