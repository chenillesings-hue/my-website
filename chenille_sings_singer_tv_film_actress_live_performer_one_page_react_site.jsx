import React from "react";
import { MotionConfig, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Music, Video, Mic2, Clapperboard, Mail, MapPin, Award, Youtube, Instagram, Facebook } from "lucide-react";

// NOTE: This is a single-file, production-ready React landing page template.
// TailwindCSS + shadcn/ui + Framer Motion
// Drop into your project (Next.js/Remix/Vite) and wire up links/forms.
// Replace placeholder image URLs and video IDs with your own assets.

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#acting", label: "Actress" },
  { href: "#music", label: "Singer" },
  { href: "#ministry", label: "Speaking" },
  { href: "#reels", label: "Reels" },
  { href: "#booking", label: "Booking" },
];

const Feature = ({ icon: Icon, title, children }) => (
  <div className="flex items-start gap-4">
    <div className="shrink-0 rounded-2xl p-3 shadow-md bg-white/70 backdrop-blur">
      <Icon className="h-6 w-6" />
    </div>
    <div>
      <h4 className="font-semibold text-lg">{title}</h4>
      <p className="text-sm text-neutral-600 leading-relaxed">{children}</p>
    </div>
  </div>
);

const Stat = ({ value, label }) => (
  <div className="text-center">
    <div className="text-3xl font-bold">{value}</div>
    <div className="text-xs uppercase tracking-widest text-neutral-600">{label}</div>
  </div>
);

export default function ChenilleSite() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="home" className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-rose-50 text-neutral-900">
        {/* NAVBAR */}
        <header className="sticky top-0 z-50 border-b border-neutral-200/60 bg-white/80 backdrop-blur">
          <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
            <a href="#home" className="font-extrabold tracking-tight text-xl">Chenille</a>
            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((n) => (
                <a key={n.href} href={n.href} className="text-sm hover:text-rose-600 transition-colors">
                  {n.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <a href="#booking">
                <Button className="rounded-2xl">Book Now</Button>
              </a>
            </div>
          </div>
        </header>

        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(244,114,182,0.18),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(99,102,241,0.15),transparent_40%)]" />
          <div className="mx-auto max-w-7xl px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium">
                <Award className="h-4 w-4" /> International Christian Artist • 4x Gospel Music Awards
              </span>
              <h1 className="mt-4 text-4xl md:text-6xl font-extrabold leading-tight">
                Singer • TV/Film Actress • Live Performance Artist
              </h1>
              <p className="mt-4 text-neutral-700 text-lg leading-relaxed">
                Chenille delivers transformative performances on stage and on camera—blending powerful vocals, magnetic storytelling, and faith-forward artistry. Based in Nashville and available worldwide for concerts, roles, and speaking engagements.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#reels"><Button className="rounded-2xl" size="lg"><Video className="mr-2 h-5 w-5"/> Watch Reels</Button></a>
                <a href="#booking"><Button variant="outline" className="rounded-2xl" size="lg"><Mail className="mr-2 h-5 w-5"/> Book Chenille</Button></a>
              </div>
              <div className="mt-8 grid grid-cols-3 md:w-3/4 gap-4">
                <Stat value="Nashville" label="Home Base" />
                <Stat value="International" label="Touring" />
                <Stat value="TV • Film • Stage" label="Mediums" />
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="md:pl-6">
              <Card className="rounded-3xl overflow-hidden shadow-xl">
                <CardContent className="p-0">
                  <div className="aspect-[4/3] w-full bg-neutral-200">
                    {/* Replace with hero image */}
                    <img
                      src="https://images.unsplash.com/photo-1535448033527-4239f2bcbac1?q=80&w=1600&auto=format&fit=crop"
                      alt="Chenille performing live"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">About Chenille</h2>
              <p className="mt-4 text-neutral-700 leading-relaxed">
                Chenille is an international Christian artist recognized with multiple gospel music awards. Her singles
                <span className="font-medium"> “Now Is the Time”</span> and
                <span className="font-medium"> “Look What God’s Done for Me”</span> have been featured on radio stations across the country. She performs in churches, theaters, and festivals, and brings the same conviction and poise to on‑camera roles for TV and film.
              </p>
              <div className="mt-6 grid gap-5">
                <Feature icon={CheckCircle} title="Professional & Reliable">
                  Seasoned with national touring and studio experience; shows up prepared and easy to work with on set.
                </Feature>
                <Feature icon={CheckCircle} title="Versatile Storyteller">
                  From gospel-opera moments to intimate on‑screen scenes, she adapts her performance to the story.
                </Feature>
                <Feature icon={CheckCircle} title="Faith-Forward Message">
                  A heart to inspire audiences with hope, excellence, and purpose.
                </Feature>
              </div>
            </div>
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle>Highlights</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 text-sm text-neutral-700">
                <div className="flex items-center gap-3"><Award className="h-5 w-5"/> 4 International Gospel Music Awards</div>
                <div className="flex items-center gap-3"><Music className="h-5 w-5"/> Radio-played singles: “Now Is the Time”, “Look What God’s Done for Me”</div>
                <div className="flex items-center gap-3"><MapPin className="h-5 w-5"/> Based in Nashville • Available worldwide</div>
                <div className="flex items-center gap-3"><Mic2 className="h-5 w-5"/> Workshops: vocal confidence, stage presence, audition prep</div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* ACTRESS */}
        <section id="acting" className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium">
                <Clapperboard className="h-4 w-4"/> TV • Film • Stage
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold">Actress for TV, Film & Live Performance</h2>
              <p className="mt-4 text-neutral-700 leading-relaxed">
                On camera, Chenille brings an authentic presence and clear emotional beats. On stage, she anchors scenes with command and warmth. Ideal for faith-based productions, inspirational stories, and roles that call for musical performance or strong character arcs.
              </p>
              <div className="mt-6 grid md:grid-cols-2 gap-4">
                <Card className="rounded-2xl">
                  <CardHeader className="pb-2"><CardTitle className="text-base">On‑Camera</CardTitle></CardHeader>
                  <CardContent className="text-sm text-neutral-700">Supporting/featured roles, testimony vignettes, host segments, commercial VO.</CardContent>
                </Card>
                <Card className="rounded-2xl">
                  <CardHeader className="pb-2"><CardTitle className="text-base">Live/Theater</CardTitle></CardHeader>
                  <CardContent className="text-sm text-neutral-700">Musical theater, narrated concerts, dramatic readings, worship drama.</CardContent>
                </Card>
              </div>
              <div className="mt-6">
                <a href="#booking"><Button className="rounded-2xl"><Mail className="mr-2 h-5 w-5"/> Inquire for Casting</Button></a>
              </div>
            </div>
            <div>
              <div className="aspect-video rounded-3xl overflow-hidden shadow-xl">
                {/* Replace with acting reel embed */}
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0"
                  title="Acting Reel"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <p className="mt-2 text-xs text-neutral-500">*Replace with your acting reel URL*</p>
            </div>
          </div>
        </section>

        {/* MUSIC */}
        <section id="music" className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="md:order-2">
              <div className="aspect-video rounded-3xl overflow-hidden shadow-xl">
                {/* Replace with music video embed */}
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube.com/embed/ysz5S6PUM-U?rel=0"
                  title="Music Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <p className="mt-2 text-xs text-neutral-500">*Replace with your official music video or live performance clip*</p>
            </div>
            <div className="md:pr-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium">
                <Music className="h-4 w-4"/> Gospel • Worship • Crossover
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold">Singer & Live Performance Artist</h2>
              <p className="mt-4 text-neutral-700 leading-relaxed">
                From intimate worship to high‑energy festival sets, Chenille’s vocal power and connection with audiences make each event memorable. Available for church services, conferences, tours, and special events.
              </p>
              <ul className="mt-6 grid gap-3 text-sm text-neutral-700">
                {[
                  "Concerts, church services, conferences",
                  "Workshops: vocal confidence, audition prep, stagecraft",
                  "Custom set lists and collaborations with house bands",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4"/> {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* MINISTRY / SPEAKING */}
        <section id="ministry" className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">Speaking & Ministry</h2>
              <p className="mt-4 text-neutral-700 leading-relaxed">
                Invite a worship experience that blends testimony, Scripture, and song. Chenille partners with pastors and event teams to uplift congregations and communities.
              </p>
              <div className="mt-6 grid gap-4">
                <Feature icon={Mic2} title="Guest Worship Sets">Dynamic, Spirit‑led worship suitable for Sundays and special nights.</Feature>
                <Feature icon={Mic2} title="Keynote + Music">Conference talks on purpose, resilience, and creativity—paired with music.</Feature>
                <Feature icon={Mic2} title="Workshops">Hands‑on training in vocal technique, stage presence, and audition prep.</Feature>
              </div>
            </div>
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle>What Organizers Say</CardTitle>
              </CardHeader>
              <CardContent className="text-neutral-700 text-sm leading-relaxed">
                “A voice of hope with professional polish. Our people were moved—and equipped.”
                <div className="mt-4 text-xs text-neutral-500">*Replace with real testimonials from your site or partners*</div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* REELS */}
        <section id="reels" className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center">Reels & Media</h2>
          <p className="mt-3 text-neutral-700 text-center max-w-3xl mx-auto">
            Acting reel, live performance highlights, and selected music videos. Swap these IDs for your official uploads.
          </p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {["dQw4w9WgXcQ", "ysz5S6PUM-U", "ScMzIvxBSi4"].map((id) => (
              <div key={id} className="aspect-video rounded-2xl overflow-hidden shadow-md">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${id}?rel=0`}
                  title="Media Reel"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ))}
          </div>
        </section>

        {/* BOOKING */}
        <section id="booking" className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">Booking & Contact</h2>
              <p className="mt-4 text-neutral-700">
                For concerts, casting, conferences, or workshops, please share details below. A team member will follow up quickly with availability and next steps.
              </p>
              <div className="mt-6 grid gap-3 text-sm">
                <div className="flex items-center gap-2"><Mail className="h-4 w-4"/> booking@chenillesings.com</div>
                <div className="flex items-center gap-2"><MapPin className="h-4 w-4"/> Nashville, TN (travels worldwide)</div>
              </div>
              <div className="mt-8 flex gap-3">
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-rose-600"><Youtube className="h-5 w-5"/> YouTube</a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-rose-600"><Instagram className="h-5 w-5"/> Instagram</a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-rose-600"><Facebook className="h-5 w-5"/> Facebook</a>
              </div>
            </div>
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle>Tell Us About Your Event or Role</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="grid gap-4">
                  <input className="w-full rounded-xl border p-3" placeholder="Your name" />
                  <input className="w-full rounded-xl border p-3" placeholder="Email" />
                  <input className="w-full rounded-xl border p-3" placeholder="Organization / Production" />
                  <textarea className="w-full rounded-xl border p-3 min-h-[120px]" placeholder="Dates, location, scope, role or event details" />
                  <Button className="rounded-2xl">Submit Inquiry</Button>
                </form>
                <p className="mt-3 text-xs text-neutral-500">*Connect this form to your email/CRM in production.*</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-neutral-200/60 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-10 grid md:grid-cols-3 gap-8 text-sm">
            <div>
              <div className="font-extrabold text-lg">Chenille</div>
              <p className="mt-2 text-neutral-600">Singer • TV/Film Actress • Live Performance Artist</p>
            </div>
            <div className="grid gap-2">
              <a href="#about" className="hover:text-rose-600">About</a>
              <a href="#acting" className="hover:text-rose-600">Actress</a>
              <a href="#music" className="hover:text-rose-600">Singer</a>
              <a href="#ministry" className="hover:text-rose-600">Speaking</a>
              <a href="#reels" className="hover:text-rose-600">Reels</a>
              <a href="#booking" className="hover:text-rose-600">Booking</a>
            </div>
            <div className="text-neutral-600">
              <div>© {new Date().getFullYear()} Chenille. All rights reserved.</div>
              <div className="mt-2 text-xs">Site template by ChatGPT • Tailwind + shadcn/ui</div>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
