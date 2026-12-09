import { useEffect, useState, type FormEvent } from "react"
import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp, deleteDoc,
  doc
} from "firebase/firestore"
import { db } from "../config/firebase.js"

interface InviteItem {
  id: string
  name: string
  message?: string
}

export default function Home() {
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [invites, setInvites] = useState<InviteItem[]>([])
  const [inviteName, setInviteName] = useState("")
  const [inviteMessage, setInviteMessage] = useState("")
  const [inviteLoader, setInviteLoader] = useState(false)
  const [inviteModalMessage, setInviteModalMessage] = useState("")
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {

    async function getAllInvites() {
      try {
        const q = query(collection(db, "Invites"), orderBy("createdAt", "desc"))
        const querySnapshot = await getDocs(q)

        const loadedInvites: InviteItem[] = querySnapshot.docs.map((snapshot) => {
          const data = snapshot.data()
          return {
            id: snapshot.id,
            name: typeof data.name === "string" ? data.name : "Guest",
            message: typeof data.message === "string" ? data.message : "",
          }
        })

        setInvites(loadedInvites)
      } catch (error) {
        console.error("Error fetching invites:", error)
      }
    }

    getAllInvites()
  }, [])

  function closeModal() {
    setShowInviteModal(false)
  }

  async function handleCreateInvite(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const trimmedName = inviteName.trim()
    const trimmedMessage = inviteMessage.trim()
    if (!trimmedName) return

    setInviteLoader(true)
    setInviteModalMessage("")

    try {
      const docRef = await addDoc(collection(db, "Invites"), {
        name: trimmedName,
        message: trimmedMessage,
        createdAt: serverTimestamp(),
      })

      if (docRef.id) {
        setInvites((prev) => [
          { id: docRef.id, name: trimmedName, message: trimmedMessage },
          ...prev,
        ])
        setInviteModalMessage("Invite created successfully")
        setInviteName("")
        setInviteMessage("")
        setShowInviteModal(false)
      }
    } catch (error) {
      console.error("Error creating invite:", error)
      setInviteModalMessage("Failed to create invite")
    } finally {
      setInviteLoader(false)
    }
  }

  async function handleCopyLink(inviteId: string) {
    const link = `${window.location.origin}/invite/${encodeURIComponent(inviteId)}`
    try {
      await navigator.clipboard.writeText(link)
      setCopiedId(inviteId)
      setTimeout(() => {
        setCopiedId((current) => (current === inviteId ? null : current))
      }, 2000)
    } catch (error) {
      console.error("Failed to copy link:", error)
    }
  }

  async function deleteInvite(id: string) {
    setInvites((prev) => prev.filter((invite) => invite.id !== id));
    await deleteDoc(doc(db, "Invites", id));
  }

  return (
    <>
      <section className="min-h-dvh w-full flex items-center justify-center p-3 md:p-6">
        {showInviteModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            onClick={closeModal}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="invite-modal-title"
              className="relative w-full max-w-[460px] rounded-2xl border border-white/15 bg-gradient-to-b from-[#2f2b28] via-[#252321] to-[#1c1a18] text-white p-6 sm:p-8 shadow-2xl space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close modal"
                onClick={closeModal}
                className="absolute top-4 right-4 h-8 w-8 rounded-lg bg-white/10 hover:bg-white/15 border border-white/10 text-white/75 hover:text-white flex items-center justify-center text-sm transition cursor-pointer"
              >
                ✕
              </button>

              <header className="text-center space-y-2.5 pt-1 pr-4 pl-4">
                <h2
                  id="invite-modal-title"
                  className="text-xl sm:text-2xl font-bold tracking-wide leading-snug"
                >
                  These are the friends that oyin actually gives a fuck about
                </h2>
                <div
                  className="h-px w-20 mx-auto bg-gradient-to-r from-transparent via-[#783F8E] to-transparent"
                  aria-hidden="true"
                />
              </header>

              {inviteModalMessage && (
                <p className={inviteModalMessage.includes("success") ? "text-green-500 text-center" : "text-red-500 text-center"}>
                  {inviteModalMessage}
                </p>
              )}

              <form onSubmit={handleCreateInvite} className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="invite-name"
                    className="block text-[11px] uppercase tracking-widest text-[#b87ad1]"
                  >
                    Name
                  </label>
                  <input
                    id="invite-name"
                    type="text"
                    name="name"
                    required
                    value={inviteName}
                    onChange={(e) => setInviteName(e.target.value)}
                    placeholder="Enter their name"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-sm sm:text-base text-white placeholder:text-white/45 focus:outline-none focus:border-[#783F8E] focus:ring-2 focus:ring-[#783F8E]/40 transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="invite-message"
                    className="block text-[11px] uppercase tracking-widest text-[#b87ad1]"
                  >
                    Personal Note
                  </label>
                  <input
                    id="invite-message"
                    type="text"
                    name="message"
                    value={inviteMessage}
                    onChange={(e) => setInviteMessage(e.target.value)}
                    placeholder="Something about them (optional)"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-sm sm:text-base text-white placeholder:text-white/45 focus:outline-none focus:border-[#783F8E] focus:ring-2 focus:ring-[#783F8E]/40 transition"
                  />
                </div>

                <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-1">
                  <button
                    type="button"
                    disabled={inviteLoader ? true : false}
                    onClick={closeModal}
                    className="sm:w-1/3 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-white border border-white/15 text-sm sm:text-base tracking-wide transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={inviteLoader}
                    className="flex-1 px-5 py-3 rounded-xl bg-[#783F8E] hover:bg-[#8d4da6] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm sm:text-base tracking-wide transition cursor-pointer shadow-md"
                  >
                    Create Invite
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <main className="relative overflow-hidden w-full min-h-[calc(100dvh-1.5rem)] md:min-h-[540px] md:max-w-[600px] bg-[url('/3.webp')] bg-cover bg-center text-white rounded-2xl border border-white/15 shadow-2xl flex flex-col">
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/60 to-black/80"
            aria-hidden="true"
          />

          <div className="relative z-10 flex-1 flex flex-col justify-between gap-2 p-6 sm:p-8 md:p-10">
            <header className="text-center space-y-3 pt-2">
              <h1 className="font-script text-5xl sm:text-6xl font-bold tracking-wider leading-[1.08]">
                <span className="text-[#783F8E] drop-shadow-[0_1px_10px_rgba(255,255,255,0.22)]">
                  Invite
                </span>{' '}
                People Here
              </h1>
              <div
                className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-[#783F8E] to-transparent"
                aria-hidden="true"
              />
              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-md mx-auto">
                This is going to be a very big day for oyin. You have to invite the right people
              </p>
            </header>

            <div className="space-y-4">
              {/* Invited People list */}
              <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
                <h2 className="text-lg sm:text-xl font-bold tracking-wide">Invited People</h2>
              </div>

              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {invites.length === 0 ? (
                  <p className="text-sm text-white/60 text-center py-4">
                    No invites yet. Click Invite to add someone.
                  </p>
                ) : (
                  invites.map((invite) => (
                    <div
                      key={invite.id}
                      className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 hover:border-[#783F8E]/70 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-base sm:text-lg tracking-wide truncate">
                          {invite.name}
                        </span>
                      </div>
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => deleteInvite(invite.id)}
                          className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-700 active:scale-[0.98] text-xs sm:text-sm tracking-wide transition cursor-pointer shadow-sm shrink-0"
                        >
                          <img src="/delete_icon.svg" alt="" className="stroke-white" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyLink(invite.id)}
                          className="px-4 py-2 rounded-lg bg-[#783F8E] hover:bg-[#8d4da6] active:scale-[0.98] text-white text-xs sm:text-sm tracking-wide transition cursor-pointer shadow-sm shrink-0"
                        >
                          {copiedId === invite.id ? "Copied!" : "Copy Link"}
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="flex flex-row items-center justify-center">
              <button className="px-6 py-4 rounded-lg bg-[#252321] hover:scale-[1.05] active:scale-[0.98] text-white text-lg sm:text-xl tracking-wide transition cursor-pointer shadow-sm shrink-0" onClick={() => setShowInviteModal(true)}>Invite</button>
            </div>
          </div>
        </main>
      </section>
    </>
  )
}
