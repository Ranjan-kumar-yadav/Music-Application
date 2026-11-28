import { useEffect, useRef, useState } from 'react'

const emotionClasses = ['Angry', 'Happy', 'Neutral', 'Sad', 'Surprise']

function cameraErrorMessage(error) {
  if (error?.name === 'NotAllowedError' || error?.name === 'PermissionDeniedError') {
    return 'Camera access was denied. Allow camera access in your browser settings, then try again.'
  }

  if (error?.name === 'NotFoundError' || error?.name === 'DevicesNotFoundError') {
    return 'No camera was found. Connect or enable a camera, then try again.'
  }

  if (error?.name === 'NotReadableError' || error?.name === 'TrackStartError') {
    return 'The camera is unavailable or already in use by another app.'
  }

  if (error?.name === 'OverconstrainedError') {
    return 'The available camera does not meet the requested settings.'
  }

  return 'The camera could not be started. Check your browser and device settings, then try again.'
}

function EmotionDetection() {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const mountedRef = useRef(false)
  const requestIdRef = useRef(0)
  const [cameraStatus, setCameraStatus] = useState('idle')
  const [cameraError, setCameraError] = useState('')

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
      requestIdRef.current += 1
      streamRef.current?.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
  }, [])

  useEffect(() => {
    if (cameraStatus === 'live' && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current
    }
  }, [cameraStatus])

  const stopCamera = () => {
    requestIdRef.current += 1
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null

    if (videoRef.current) {
      videoRef.current.srcObject = null
    }

    setCameraStatus('idle')
    setCameraError('')
  }

  const startCamera = async () => {
    setCameraError('')

    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraStatus('error')
      setCameraError(
        'Camera access requires a supported browser and a secure page (HTTPS or localhost).',
      )
      return
    }

    const requestId = requestIdRef.current + 1
    requestIdRef.current = requestId
    setCameraStatus('requesting')

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: false,
      })

      if (!mountedRef.current || requestId !== requestIdRef.current) {
        stream.getTracks().forEach((track) => track.stop())
        return
      }

      streamRef.current = stream
      setCameraStatus('live')
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch (error) {
      if (!mountedRef.current || requestId !== requestIdRef.current) return
      setCameraStatus('error')
      setCameraError(cameraErrorMessage(error))
    }
  }

  return (
    <section className="mx-auto min-h-screen max-w-7xl px-4 py-10 text-white sm:px-6 sm:py-14">
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-green-400">
          AI INTEGRATION PREVIEW
        </p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
          Emotion <span className="text-green-400">Detection.</span>
        </h1>
        <p className="mt-4 leading-7 text-gray-400">
          Renix is designed to recommend music that matches facial emotion. This
          preview lets you check camera access; emotion analysis and personalized
          recommendations are not connected yet.
        </p>
      </div>

      <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-8">
        <section className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">Camera preview</h2>
              <p className="mt-1 text-sm text-gray-400">
                Camera stays on this page and is never recorded or uploaded.
              </p>
            </div>
            {cameraStatus === 'live' && (
              <span className="inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/5 px-3 py-1.5 text-xs font-medium text-green-300">
                <span className="h-2 w-2 rounded-full bg-green-400" aria-hidden="true" />
                Camera on
              </span>
            )}
          </div>

          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-[#080b09]">
            {cameraStatus === 'live' ? (
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                aria-label="Live camera preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-green-400/20 bg-green-400/5 text-green-300 sm:h-16 sm:w-16">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    className="h-7 w-7 sm:h-8 sm:w-8"
                  >
                    <path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h9A1.5 1.5 0 0 1 16 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 4 16.5v-9Z" />
                    <path d="m16 10 4-2v8l-4-2" />
                    <circle cx="10" cy="12" r="2.5" />
                  </svg>
                </div>
                <p className="mt-4 font-semibold text-gray-200">
                  {cameraStatus === 'requesting'
                    ? 'Waiting for camera permission…'
                    : 'Camera preview is off'}
                </p>
                <p className="mt-1 max-w-sm text-sm leading-6 text-gray-500">
                  Select Start Camera when you are ready. Your browser will ask
                  for permission.
                </p>
              </div>
            )}
          </div>

          {cameraError && (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3 text-sm leading-6 text-red-200"
            >
              {cameraError}
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-3">
            {cameraStatus === 'live' ? (
              <button
                type="button"
                onClick={stopCamera}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-gray-200 transition hover:border-white/30 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
              >
                Stop Camera
              </button>
            ) : (
              <button
                type="button"
                onClick={startCamera}
                disabled={cameraStatus === 'requesting'}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-green-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-green-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0f0d] disabled:cursor-wait disabled:opacity-60"
              >
                {cameraStatus === 'requesting' ? 'Requesting permission…' : 'Start Camera'}
              </button>
            )}
            <p className="self-center text-xs leading-5 text-gray-500">
              No photos or video are captured, saved, or transmitted.
            </p>
          </div>
        </section>

        <div className="flex min-w-0 flex-col gap-6">
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-green-400">
              MODEL STATUS
            </p>
            <h2 className="mt-3 text-xl font-bold">Waiting for AI integration</h2>
            <p className="mt-2 text-sm leading-6 text-gray-400">
              No emotion is being detected in this preview. A model and backend
              connection will be needed before Renix can return a result.
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
            <h2 className="text-lg font-bold">Supported emotion classes</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 min-[480px]:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
              {emotionClasses.map((emotion) => (
                <li
                  key={emotion}
                  className="flex min-w-0 items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 py-3 text-sm font-medium text-gray-200"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-green-400" aria-hidden="true" />
                  <span className="truncate">{emotion}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-green-400">
              FOR YOUR CURRENT MOOD
            </p>
            <h2 className="mt-2 text-xl font-bold">Music recommendations</h2>
          </div>
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
            Not connected
          </span>
        </div>
        <div className="mt-4 rounded-xl border border-dashed border-white/15 px-4 py-8 text-center sm:py-10">
          <p className="font-semibold text-gray-200">Recommendations will appear here</p>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-gray-500">
            Music suggestions will be available after real emotion model
            integration. No recommendations are being generated in this preview.
          </p>
        </div>
      </section>
    </section>
  )
}

export default EmotionDetection

