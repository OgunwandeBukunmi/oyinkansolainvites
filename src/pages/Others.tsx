import { Link } from 'react-router-dom'

export default function Others() {
    return (
        <section className="min-h-dvh w-full flex items-center justify-center p-3 md:p-6">
            <main className="relative overflow-hidden w-full min-h-[calc(100dvh-1.5rem)] md:min-h-[540px] md:max-w-[600px] bg-[url('/3.webp')] bg-cover bg-center text-white rounded-2xl border border-white/15 shadow-2xl flex flex-col">
                <div
                    className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/65 to-black/85"
                    aria-hidden="true"
                />

                <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center gap-6 p-6 sm:p-8 md:p-10">
                    <span className="px-3.5 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-[11px] uppercase tracking-[0.2em] text-[#b87ad1]">
                        No Invite Found
                    </span>

                    <header className="space-y-3 max-w-md">
                        <h1 className="font-script text-5xl sm:text-6xl font-bold tracking-wider leading-[1.08]">
                            Looks like you dont have an{' '}
                            <span className="text-[#783F8E] drop-shadow-[0_1px_10px_rgba(255,255,255,0.22)]">
                                invite
                            </span>{' '}
                            soo sad
                        </h1>
                        <div
                            className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-[#783F8E] to-transparent"
                            aria-hidden="true"
                        />
                    </header>
                    <p>That means she didnt like you so sad, you're such a <span className='text-yellow-300'>bitch</span></p>

                    <div className="w-full max-w-sm px-5 py-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 space-y-4">
                        <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                            Enjoy an Oyin Heart though
                        </p>
                        <Link
                            to="/heart"
                            className="inline-flex w-full items-center justify-center px-5 py-3 rounded-xl bg-[#783F8E] hover:bg-[#8d4da6] active:scale-[0.98] text-white text-sm sm:text-base tracking-wide transition shadow-md"
                        >
                            OYIN HEART
                        </Link>
                    </div>
                </div>
            </main>
        </section>
    )
}
