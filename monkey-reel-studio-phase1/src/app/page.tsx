import Link from "next/link";
import { ArrowRight, Camera, Clapperboard, Smartphone, Video } from "lucide-react";

const modules = [
  ["01", "Mobile Camera Basics", "Camera settings, focus, exposure and frame rates."],
  ["02", "Planning Your Reel", "Ideas, hooks, storyboards and shot lists."],
  ["03", "Lighting & Composition", "Natural light, framing and cinematic movement."],
  ["04", "Shooting Techniques", "Gimbal movements, transitions and B-roll."],
  ["05", "Mobile Reel Editing", "Edit, sound design, captions and colour."],
  ["06", "Posting & Growth", "Publishing strategy and content optimization."]
];

export default function Home() {
  return <main>
    <nav className="container flex items-center justify-between py-6">
      <Link href="/" className="text-xl font-black tracking-tight">MONKEY <span className="text-forest">REEL STUDIO</span></Link>
      <div className="hidden gap-7 text-sm font-semibold md:flex"><a href="#course">Course</a><a href="#curriculum">Curriculum</a><Link href="/login">Student Login</Link></div>
      <Link className="btn" href="/admission">Book Your Seat <ArrowRight size={16} className="ml-2"/></Link>
    </nav>

    <section className="container grid items-center gap-10 pb-16 pt-8 md:grid-cols-2 md:pb-24">
      <div>
        <div className="mb-5 inline-flex rounded-full border border-green-200 bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-forest">Learn • Create • Earn</div>
        <h1 className="max-w-xl text-5xl font-black leading-[1.05] tracking-tight md:text-6xl">Don't just watch reels. <span className="text-forest">Learn to create</span> them.</h1>
        <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">Turn your smartphone into a creative tool. Learn practical shooting, editing and reel-making skills with Monkey Reel Studio.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link className="btn" href="/admission">Join the Course <ArrowRight className="ml-2" size={17}/></Link><a className="btn btn-outline" href="#curriculum">Explore Curriculum</a></div>
        <div className="mt-8 flex gap-8 text-sm"><div><b className="block text-2xl">₹4,500</b><span className="text-gray-500">Course fee</span></div><div><b className="block text-2xl">10 seats</b><span className="text-gray-500">Per batch</span></div><div><b className="block text-2xl">Practical</b><span className="text-gray-500">Hands-on learning</span></div></div>
      </div>
      <div className="relative rounded-[30px] bg-forest p-5 text-white shadow-2xl">
        <div className="absolute right-7 top-7 rounded-full bg-lime px-4 py-2 text-xs font-black text-ink">REEL MASTERY</div>
        <div className="flex aspect-[4/4.2] flex-col justify-between rounded-[22px] border border-white/15 bg-gradient-to-br from-[#286448] via-[#163e2c] to-[#0b2117] p-7">
          <div><Video size={42}/><p className="mt-3 text-xs font-bold uppercase tracking-[.25em] text-lime">Mobile filmmaking workshop</p></div>
          <div><p className="text-4xl font-black leading-tight">SHOOT.<br/>EDIT.<br/><span className="text-lime">CREATE.</span></p><p className="mt-4 text-sm text-white/70">Your creator journey starts here.</p></div>
          <div className="flex items-center justify-between border-t border-white/20 pt-4 text-xs font-bold"><span>MONKEY REEL STUDIO</span><span>SURAT • GUJARAT</span></div>
        </div>
      </div>
    </section>

    <section id="course" className="bg-white py-16">
      <div className="container">
        <div className="max-w-2xl"><p className="text-sm font-black uppercase tracking-widest text-forest">The course</p><h2 className="mt-3 text-4xl font-black">Mobile Reel Mastery</h2><p className="mt-4 text-gray-600">A practical learning experience for aspiring creators, business owners and anyone who wants to make better reels.</p></div>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {[["Smartphone Skills","Learn to shoot confidently with the phone you own.",Smartphone],["Creative Storytelling","Build engaging reels with strong hooks and clear stories.",Clapperboard],["Professional Practice","Understand lighting, composition, editing and delivery.",Camera]].map(([title,desc,Icon]: any)=><div className="card" key={title}><Icon className="text-forest" size={30}/><h3 className="mt-5 text-xl font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-gray-600">{desc}</p></div>)}
        </div>
      </div>
    </section>

    <section id="curriculum" className="container py-16">
      <p className="text-sm font-black uppercase tracking-widest text-forest">What you will learn</p><h2 className="mt-3 text-4xl font-black">Course curriculum</h2>
      <div className="mt-8 grid gap-3 md:grid-cols-2">{modules.map(([n,title,desc])=><div className="card flex gap-4" key={n}><span className="text-2xl font-black text-lime">{n}</span><div><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm text-gray-600">{desc}</p></div></div>)}</div>
    </section>

    <section className="container pb-16"><div className="rounded-[28px] bg-ink p-8 text-white md:flex md:items-center md:justify-between md:p-12"><div><p className="text-sm font-bold uppercase tracking-widest text-lime">Limited seats per batch</p><h2 className="mt-3 text-3xl font-black">Your creator journey starts now.</h2><p className="mt-3 text-white/65">Only 10 confirmed students in each batch.</p></div><div className="mt-7 md:mt-0"><p className="mb-3 text-3xl font-black">₹4,500</p><Link className="btn" href="/admission">Apply for Admission <ArrowRight className="ml-2" size={16}/></Link></div></div></section>
    <footer className="border-t border-gray-200 bg-white py-7 text-center text-sm text-gray-500">© {new Date().getFullYear()} Monkey Reel Studio. Learn • Create • Earn.</footer>
  </main>;
}
