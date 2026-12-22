'use client'

import { useState } from 'react'
import { TrendingUp, Target, Timer, Mountain } from 'lucide-react'
import VideoUpload from '@/components/VideoUpload'
import RetiredNotice from '@/components/RetiredNotice'
import AnalysisResults from '@/components/AnalysisResults'
import ProcessingStatus from '@/components/ProcessingStatus'

// The analysis API was switched off in Nov 2026. Set to false to bring uploads back.
const RETIRED = true

type AppState = 'upload' | 'processing' | 'results'

interface AnalysisData {
  jobId: string
  metrics: any
  formattedMetrics: any
  feedback: string
  videoUrl: string
  cleanVideoUrl: string
}

export default function Home() {
  const [state, setState] = useState<AppState>('upload')
  const [jobId, setJobId] = useState<string | null>(null)
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null)
  const [processingError, setProcessingError] = useState<string | null>(null)

  const handleUploadComplete = (id: string) => {
    setProcessingError(null)
    setJobId(id)
    setState('processing')
  }

  const handleProcessingComplete = (data: AnalysisData) => {
    setAnalysisData(data)
    setState('results')
  }

  const handleReset = () => {
    setJobId(null)
    setAnalysisData(null)
    setState('upload')
  }

  return (
    <div className="relative min-h-screen">
      <div className="container mx-auto px-6 py-12 max-w-6xl relative z-10">
        <header className="mb-12 sm:mb-16 animate-slide-up">
          <div className="flex items-baseline gap-4 mb-3">
            <div aria-hidden="true" className="w-3 h-3 bg-[rgb(var(--neon-yellow))] rotate-45" />
            <h1 className="font-display text-7xl md:text-8xl tracking-tight" 
                style={{ 
                  background: 'linear-gradient(135deg, rgb(var(--neon-yellow)) 0%, rgb(var(--neon-pink)) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
              BETAVIEW
            </h1>
          </div>
          <div className="flex items-center gap-3 ml-7">
            <div aria-hidden="true" className="h-px w-12 bg-[rgb(var(--neon-yellow))]" />
            <p className="text-sm tracking-widest opacity-70 uppercase text-balance">
              Computer Vision Technique Analysis
            </p>
          </div>
        </header>

        <div className="space-y-12">
          {state === 'upload' && (
            <>
              <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                {RETIRED ? (
                  <RetiredNotice />
                ) : (
                  <VideoUpload onUploadComplete={handleUploadComplete} initialError={processingError} />
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-slide-up" 
                   style={{ animationDelay: '0.4s' }}>
                <FeatureCard
                  icon={<TrendingUp className="w-8 h-8" />}
                  number="01"
                  title="Path Efficiency"
                  description="Hip trajectory analysis"
                  delay="0.5s"
                />
                <FeatureCard
                  icon={<Target className="w-8 h-8" />}
                  number="02"
                  title="Foot Precision"
                  description="Micro-adjustment detection"
                  delay="0.6s"
                />
                <FeatureCard
                  icon={<Timer className="w-8 h-8" />}
                  number="03"
                  title="Movement Rhythm"
                  description="Tempo pattern metrics"
                  delay="0.7s"
                />
              </div>

              {!RETIRED && (
                <div className="flex items-center gap-4 pt-8 opacity-60 animate-slide-up" 
                   style={{ animationDelay: '0.8s' }}>
                <Mountain aria-hidden="true" className="w-4 h-4" />
                <div className="h-px flex-1 bg-current opacity-20" />
                <p className="text-xs tracking-widest uppercase">
                  Upload • Analyze • Improve
                </p>
                <div className="h-px flex-1 bg-current opacity-20" />
              </div>
              )}
            </>
          )}

          {state === 'processing' && jobId && (
            <ProcessingStatus
              jobId={jobId}
              onComplete={handleProcessingComplete}
              onError={(error) => {
                handleReset()
                setProcessingError(error)
              }}
            />
          )}

          {state === 'results' && analysisData && (
            <AnalysisResults
              data={analysisData}
              onReset={handleReset}
            />
          )}
        </div>

        <footer className="mt-16 sm:mt-24 pt-8 border-t border-chalk/10 text-center">
          {!RETIRED && (
            <p className="text-xs tracking-wider uppercase mb-1 opacity-70">
              Video Auto-Deletion After 24 Hours
            </p>
          )}
          <p className="text-[10px] tracking-widest opacity-60">
            POSE ESTIMATION × MEDIAPIPE × HEURISTIC ANALYSIS
          </p>
          <a
            href="https://ko-fi.com/anselmlong"
            target="_blank"
            rel="noopener"
            className="inline-block mt-4 text-[10px] tracking-widest uppercase opacity-60 hover:opacity-100 transition-opacity"
          >
            ☕ Support on Ko-fi
          </a>
        </footer>
      </div>

      <div aria-hidden="true" className="fixed top-4 right-4 z-50 flex flex-col gap-2 opacity-20">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="w-2 h-2 border border-current" />
        ))}
      </div>
    </div>
  )
}

function FeatureCard({ 
  icon, 
  number, 
  title, 
  description,
  delay 
}: { 
  icon: React.ReactNode
  number: string
  title: string
  description: string
  delay: string
}) {
  return (
    <div className="metric-card animate-slide-in-right" style={{ animationDelay: delay }}>
      <div className="flex items-start justify-between mb-4">
        <span aria-hidden="true" className="font-display text-5xl opacity-10 leading-none">
          {number}
        </span>
        <div aria-hidden="true" className="text-[rgb(var(--neon-yellow))]">
          {icon}
        </div>
      </div>
      <h2 className="font-display text-xl mb-2 tracking-wide">
        {title}
      </h2>
      <p className="text-xs opacity-70 tracking-wide uppercase">
        {description}
      </p>
    </div>
  )
}
