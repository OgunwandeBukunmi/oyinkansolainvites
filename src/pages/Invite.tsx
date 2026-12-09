import { useGSAP } from "@gsap/react"
import confetti from "canvas-confetti"
import gsap from "gsap"
import { toPng } from "html-to-image"
import { useEffect, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { SplitText } from "gsap/SplitText"
import { doc, getDoc } from "firebase/firestore"
import { db } from "../config/firebase.js"
gsap.registerPlugin(SplitText)

const CONFETTI_COLORS = ["#783F8E", "#b87ad1", "#f472b6", "#ffffff", "#e9d5ff"]

function fireEntryConfetti() {
  const shared = {
    particleCount: 55,
    spread: 60,
    colors: CONFETTI_COLORS,
    zIndex: 50,
    disableForReducedMotion: true,
  }

  confetti({ ...shared, angle: 60, origin: { x: 0, y: 0.65 } })
  confetti({ ...shared, angle: 120, origin: { x: 1, y: 0.65 } })
}

export default function Invite() {
  const { id } = useParams()
  const navigate = useNavigate()
  const inviteCardRef = useRef<HTMLElement>(null)
  const [isDownloading, setIsDownloading] = useState(false)
  const [inviteInfo, setInviteInfo] = useState<{ id: string, name: string, message: string, createdAt: Date } | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const nameRef = useRef<HTMLHeadingElement>(null)
  const messageRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!id) {
      navigate("/noinvite")
      return;
    }
    const invitedId = id

    async function getInvite() {
      try {
        setIsLoading(true)

        const docRef = doc(db, "Invites", invitedId)
        const docSnap = await getDoc(docRef)

        if (!docSnap.exists()) {
          navigate("/noinvite")
          return
        }
        const raw_data = docSnap.data()
        const data = {
          id: docSnap.id,
          name: raw_data.name,
          message: raw_data.message,
          createdAt: raw_data.createdAt,
        }

        console.log("Retrieved invite:", data)

        setInviteInfo(data)
      } catch (error) {
        console.error("Error fetching invitation:", error)
        setError("Unable to load this invitation.")
      } finally {
        setIsLoading(false)
      }
    }

    getInvite()

    return () => {
      confetti.reset()
    }
  }, [id, navigate])

  useGSAP(
    () => {
      if (!inviteInfo || !nameRef.current || !messageRef.current) return

      const nameSplit = SplitText.create(nameRef.current, {
        type: "words,chars",
      })
      const messageSplit = SplitText.create(messageRef.current, {
        type: "words,chars",
      })

      const tl = gsap.timeline()
      tl.call(fireEntryConfetti, [], 0.1)

      tl.fromTo(
        ".image-slideshow > div",
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 2,
          stagger: 1.5,
          ease: "power3.out",
        }
      )

      tl.fromTo(
        ".image-slideshow",
        { opacity: 1 },
        { opacity: 0, scale: 0, pointerEvents: "none", duration: 2, ease: "power3.out" }
      )

      tl.fromTo(
        ".image_grid > div",
        { opacity: 0, y: 100 },
        { opacity: 1, y: 0, ease: "power3.out", stagger: 0.1 }
      )

      tl.fromTo(
        nameSplit.chars,
        {
          opacity: 0,
          scale: 0.8,
          y: 100,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
        }
      )
      tl.fromTo(
        messageSplit.chars,
        {
          opacity: 0,
          scale: 0.8,
          y: 100,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.05,
          stagger: 0.05,
          ease: "power3.out",
        }
      )

      tl.fromTo(
        ".info_grid > div",
        { opacity: 0, y: 100 },
        { opacity: 1, y: 0, ease: "power3.out", stagger: 0.1 }
      )
      tl.fromTo(
        ".actionbuttons > button",
        { opacity: 0, y: 100 },
        { opacity: 1, y: 0, ease: "power3.out", stagger: 0.1 }
      )
      tl.call(fireEntryConfetti, [], "-=1.4")

      return () => {
        nameSplit.revert()
        messageSplit.revert()
      }
    },
    {
      dependencies: [inviteInfo],
    }
  )

  async function downloadInvite() {
    if (!inviteCardRef.current || isDownloading) return

    try {
      setIsDownloading(true)
      const dataUrl = await toPng(inviteCardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#252321",
      })

      const safeName = (id ?? "guest")
        .trim()
        .replace(/[^a-z0-9_-]+/gi, "-")
        .toLowerCase()

      const link = document.createElement("a")
      link.download = `oyin-birthday-invite-${safeName || "guest"}.png`
      link.href = dataUrl
      link.click()
    } catch (error) {
      console.error("Failed to download invite image:", error)
    } finally {
      setIsDownloading(false)
    }
  }
  if (isLoading) {
    return (
      <section className="min-h-dvh flex items-center justify-center bg-[#252321] text-white">
        Loading invitation...
      </section>
    )
  }

  if (error || !inviteInfo) {
    return (
      <section className="min-h-dvh flex items-center justify-center bg-[#252321] text-white">
        {error || "Invitation not found."}
      </section>
    )
  }
  return (

    // This is the animation sequence 
    // 1. 4-image intro slide show sequence then shrink into the top part of the page 
    // 2. Then a splittexted Hi, [Name]. You are invited to my secret birthday party that even i dont knwo off, time and location
    // 3.button has two button A. OYIN HEART B. Download Invite button
    <section className=" relative min-h-dvh w-full flex items-center justify-center p-3 md:p-6">
      {/* image slideshow of the birthday girl with text overlay */}
      <div className="image-slideshow fixed inset-0 z-30 overflow-hidden bg-[#252321]">
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src="/2.webp"
            alt=""
            className="h-full w-full object-cover md:object-contain object-center"
          />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src="/7.webp"
            alt=""
            className="h-full w-full object-cover md:object-contain object-center"
          />
        </div>   <div className="absolute inset-0 flex items-center justify-center">
          <img
            src="/6.webp"
            alt=""
            className="h-full w-full object-cover md:object-contain object-center"
          />
        </div>   <div className="absolute inset-0 flex items-center justify-center">
          <img
            src="/5.webp"
            alt=""
            className="h-full w-full object-cover md:object-contain object-center"
          />
        </div>
      </div>

      <main
        ref={inviteCardRef}
        className="relative overflow-hidden w-full h-[calc(100dvh-1.5rem)] md:h-[580px] md:max-w-[600px] bg-gradient-to-b from-white/[0.06] via-[#252321] to-[#1c1a18] text-white rounded-2xl border border-white/15 shadow-2xl flex flex-col"
      >

        <div className="image_grid h-[30%] shrink-0 grid grid-cols-2 grid-rows-2 gap-1.5 p-2">
          <div className="col-span-1 row-span-2 relative overflow-hidden rounded-xl min-h-0 min-w-0 border border-white/10">
            <img
              src="/3.webp"
              alt=""
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="col-span-1 row-span-2 relative overflow-hidden rounded-xl min-h-0 min-w-0 border border-white/10">
            <img
              src="/8.webp"
              alt=""
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-between gap-4 px-5 pb-5 pt-3 sm:px-8 sm:pb-7 sm:pt-4 overflow-y-auto">
          <header className="text-center space-y-2.5">
            <h1 ref={nameRef} className="font-script text-5xl sm:text-6xl font-bold tracking-wider leading-[1.05]">
              Hi{' '}
              <span className="text-[#783F8E] drop-shadow-[0_1px_10px_rgba(255,255,255,0.22)]">
                {inviteInfo?.name}
              </span>
            </h1>
            <div
              className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-[#783F8E] to-transparent"
              aria-hidden="true"
            />
            <p ref={messageRef} className="text-md sm:text-base text-white/90 leading-relaxed max-w-md mx-auto">
              {inviteInfo?.message} <br /> I want to invtie you to my birthay party that I don't even know of yet
            </p>
          </header>

          <div className=" info_grid grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 space-y-1">
              <p className="text-[11px] uppercase tracking-widest text-[#b87ad1]">
                Date &amp; Time
              </p>
              <p className="text-sm sm:text-base text-white">December 22th 2026 12:00 noon</p>
            </div>
            <div className="px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 space-y-1">
              <p className="text-[11px] uppercase tracking-widest text-[#b87ad1]">
                Location
              </p>
              <p className="text-sm sm:text-base text-white">
                In my house (you know the address)
              </p>
            </div>
          </div>

          <div className="actionbuttons flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
            <button
              type="button"
              className="flex-1 px-5 py-3 rounded-xl bg-[#783F8E] hover:bg-[#8d4da6] active:scale-[0.98] text-white text-sm sm:text-base tracking-wide transition cursor-pointer shadow-md"
              onClick={() => navigate("/heart")}

            >
              OYIN HEART💓
            </button>
            <button
              type="button"
              disabled={isDownloading}
              className="flex-1 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed text-white border border-white/15 hover:border-[#783F8E]/70 text-sm sm:text-base tracking-wide transition cursor-pointer shadow-sm"
              onClick={downloadInvite}
            >
              {isDownloading ? "Downloading..." : "Download Invite"}
            </button>
          </div>
        </div>
      </main>
    </section>
  )
}
