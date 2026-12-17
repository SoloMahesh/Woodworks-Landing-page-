import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, Compass, Hammer } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = { title: "Our Process", description: "From first conversation to final installation, discover how we bring a bespoke piece to life." };

const steps = [
  { number: "01", title: "Discover", text: "Share your space, references, timeline, and the way you want to live. We begin with an unhurried consultation.", icon: Compass },
  { number: "02", title: "Design", text: "We refine proportions, timber, finishes, and hardware into a considered proposal made for your room.", icon: ClipboardCheck },
  { number: "03", title: "Make & install", text: "Your piece is built in our workshop, finished by hand, and delivered with the care a lasting object deserves.", icon: Hammer },
];

export default function ProcessPage() {
  return <main className="pt-32"><Navbar /><section className="px-6 pb-24"><div className="max-w-7xl mx-auto"><p className="eyebrow mb-5">A considered commission</p><h1 className="max-w-4xl text-5xl md:text-7xl font-serif leading-[.98]">From a good idea to an object you&apos;ll keep.</h1><p className="mt-8 max-w-xl text-primary/70 leading-relaxed">Our process keeps decisions clear and craftsmanship visible. Every commission is tailored; every step has a purpose.</p><div className="mt-20 grid md:grid-cols-3 border-y border-primary/10">{steps.map(({number,title,text,icon: Icon}) => <article key={number} className="py-12 md:px-10 border-b md:border-b-0 md:border-r last:border-0 border-primary/10"><span className="text-accent font-serif text-2xl">{number}</span><Icon className="mt-12 text-accent" size={28}/><h2 className="mt-6 text-3xl font-serif">{title}</h2><p className="mt-4 text-sm leading-relaxed text-primary/70">{text}</p></article>)}</div><div className="mt-20 bg-primary px-8 py-12 md:p-16 text-surface flex flex-col md:flex-row gap-8 justify-between items-start md:items-end"><div><p className="eyebrow">Start with a conversation</p><h2 className="mt-5 text-3xl md:text-5xl font-serif">Tell us what your space needs.</h2></div><Link href="/contact" className="inline-flex items-center gap-3 bg-surface px-6 py-4 text-xs uppercase tracking-widest text-primary font-semibold">Request a consultation <ArrowRight size={15}/></Link></div></div></section><Footer /></main>;
}
