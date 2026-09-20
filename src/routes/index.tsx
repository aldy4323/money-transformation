import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  BookOpenCheck,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  ClipboardCheck,
  Compass,
  Eye,
  FileCheck2,
  Focus,
  Layers3,
  Lightbulb,
  Menu,
  PencilLine,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { faqItems, productConfig, simulationData } from "@/config/product";

const description = "Pendamping refleksi yang menghubungkan empat chart, kondisi nyata, dan satu rencana tindakan 30 hari yang dapat ditinjau.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${productConfig.name} — Dari insight menjadi langkah yang jelas` },
      { name: "description", content: description },
      { property: "og:title", content: `${productConfig.name} — Dari insight menjadi langkah yang jelas` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const navItems = [
  ["Cara Kerja", "#cara-kerja"],
  ["Yang Anda Dapatkan", "#hasil"],
  ["Contoh", "#contoh"],
  ["FAQ", "#faq"],
] as const;

function scrollToInterest() {
  document.querySelector("#minat")?.scrollIntoView({ behavior: "smooth" });
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 text-foreground" aria-label="Kembali ke awal halaman">
          <span className="grid size-9 place-items-center rounded-full border border-accent/60 bg-card"><Compass className="size-4" /></span>
          <span className="max-w-44 font-display text-[15px] font-semibold leading-tight sm:max-w-none sm:text-base">{productConfig.name}</span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi utama">
          {navItems.map(([label, href]) => <a key={href} href={href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">{label}</a>)}
        </nav>
        <div className="hidden lg:block"><Button size="lg" onClick={scrollToInterest}>Daftar Minat Pilot <ArrowRight /></Button></div>
        <Button variant="ghost" size="icon" className="size-11 lg:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Tutup menu" : "Buka menu"}>{open ? <X /> : <Menu />}</Button>
      </div>
      {open && <nav id="mobile-menu" className="border-t border-border bg-background px-4 py-4 lg:hidden" aria-label="Navigasi mobile">
        <div className="mx-auto flex max-w-7xl flex-col gap-1">{navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded-lg px-3 font-medium hover:bg-secondary">{label}</a>)}<Button className="mt-3 h-11" onClick={() => { setOpen(false); scrollToInterest(); }}>Daftar Minat Pilot <ArrowRight /></Button></div>
      </nav>}
    </header>
  );
}

function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-xl rounded-3xl border border-border bg-card p-3 shadow-[0_24px_70px_-38px_var(--foreground)] sm:p-5">
      <div className="mb-3 flex items-center justify-between rounded-2xl bg-secondary px-4 py-3 text-xs font-semibold text-secondary-foreground"><span>Contoh tampilan • Data simulasi</span><span className="flex items-center gap-1.5"><CircleDot className="size-3" /> Demo</span></div>
      <div className="rounded-2xl border border-border p-5 sm:p-7">
        <div className="mb-7 flex items-start justify-between gap-3"><div><p className="mb-1 text-xs font-semibold uppercase text-muted-foreground">Ruang refleksi Anda</p><h2 className="font-display text-2xl font-semibold">Selamat datang kembali.</h2></div><span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Sparkles className="size-4" /></span></div>
        <div className="mb-4 rounded-2xl bg-primary p-5 text-primary-foreground">
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase opacity-80"><Target className="size-4" /> Fokus aktif</div>
          <p className="font-display text-xl leading-snug">{simulationData.focus}</p>
          <div className="mt-5 flex items-center gap-2 text-sm"><CheckCircle2 className="size-4" /> {simulationData.status}</div>
        </div>
        <div className="grid gap-4 sm:grid-cols-[1.25fr_.75fr]">
          <div className="rounded-2xl border border-border bg-background p-4"><p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">Aktivitas hari ini</p><p className="text-sm font-medium leading-relaxed">{simulationData.activity}</p><a href="#contoh" className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary">Lihat dasar refleksi <ChevronRight className="size-4" /></a></div>
          <div className="rounded-2xl bg-secondary p-4"><div className="mb-3 flex items-end justify-between"><span className="text-xs font-semibold uppercase text-muted-foreground">Progres contoh</span><span className="font-display text-2xl font-semibold">8/30</span></div><div className="h-2 overflow-hidden rounded-full bg-background"><div className="h-full w-[27%] rounded-full bg-accent" /></div><p className="mt-3 text-xs text-muted-foreground">8 dari 30 hari tercatat • data demonstrasi</p></div>
        </div>
      </div>
    </div>
  );
}

const problems = [
  ["Konteks tersebar", "Chart, catatan, dan percakapan tersimpan di tempat berbeda."],
  ["Penjelasan terasa bertabrakan", "Sulit memahami mana yang relevan dan mana yang perlu diperiksa kembali."],
  ["Terlalu banyak hal ingin diperbaiki", "Semua terasa penting, tetapi langkah pertama belum jelas."],
  ["Insight belum menjadi kebiasaan", "Semangat awal belum selalu diikuti tindakan yang dapat dipantau."],
] as const;

const benefits = [
  [Layers3, "Satukan konteks", "Empat chart, fakta kehidupan, dan jawaban refleksi tersusun dalam satu perjalanan."],
  [Focus, "Pilih satu fokus", "Tinjau usulan prioritas berdasarkan jawaban dan kondisi Anda, lalu konfirmasi atau koreksi."],
  [ClipboardCheck, "Jalankan dan evaluasi", "Gunakan rencana 30 hari, check-in, dan evaluasi mingguan untuk meninjau tindakan."],
] as const;

const steps = [
  ["01", "Lengkapi konteks dan unggah chart", "Isi kondisi kehidupan yang relevan dan unggah chart BaZi, Vedic, Western Astrology, serta ZWDS yang sudah Anda miliki."],
  ["02", "Tinjau pembacaan setiap sistem", "Setiap chart dibaca secara terpisah sebelum dibandingkan. Kesamaan, perbedaan, dan keterbatasan tetap ditampilkan."],
  ["03", "Hubungkan dengan kondisi nyata", "Konfirmasi fakta dan telusuri tujuh pilar melalui pertanyaan reflektif."],
  ["04", "Tentukan satu fokus", "Tinjau usulan masalah prioritas. Anda dapat menyetujui, mengoreksi, atau meminta penggalian ulang."],
  ["05", "Jalankan rencana 30 hari", "Catat langkah yang selesai, hambatan, dan refleksi; kemudian evaluasi setiap minggu."],
] as const;

const pillars = [
  ["Purpose", "Untuk apa Anda ingin memperbaiki kondisi keuangan?"],
  ["Identity", "Cerita apa tentang diri Anda yang memengaruhi pilihan?"],
  ["Value", "Apakah penggunaan waktu sejalan dengan prioritas?"],
  ["Belief", "Keyakinan apa tentang uang yang perlu ditinjau?"],
  ["Skill", "Kemampuan apa yang sudah atau perlu dikembangkan?"],
  ["Behavior", "Kebiasaan apa yang terlihat dalam keputusan sehari-hari?"],
  ["Environment", "Bagaimana orang dan informasi di sekitar memengaruhi Anda?"],
] as const;

function SectionIntro({ kicker, title, body, center = false }: { kicker?: string; title: string; body?: string; center?: boolean }) {
  return <div className={center ? "mx-auto mb-12 max-w-3xl text-center" : "mb-12 max-w-3xl"}>{kicker && <p className="mb-3 text-xs font-bold uppercase text-primary">{kicker}</p>}<h2 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>{body && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{body}</p>}</div>;
}

function ProductDemo() {
  const [choice, setChoice] = useState("Sesuai");
  const [completed, setCompleted] = useState(false);
  return (
    <Tabs defaultValue="insight" className="w-full">
      <TabsList className="mb-6 grid h-auto w-full grid-cols-1 gap-1 rounded-2xl p-1.5 sm:grid-cols-3">
        <TabsTrigger className="min-h-11 whitespace-normal" value="insight">Ringkasan insight</TabsTrigger>
        <TabsTrigger className="min-h-11 whitespace-normal" value="focus">Fokus perubahan</TabsTrigger>
        <TabsTrigger className="min-h-11 whitespace-normal" value="plan">Rencana dan progres</TabsTrigger>
      </TabsList>
      <TabsContent value="insight" className="rounded-3xl border border-border bg-card p-5 sm:p-8">
        <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-primary"><BookOpenCheck className="size-4" /> Contoh ini berasal dari jawaban simulasi, bukan pembacaan chart asli.</div>
        <div className="grid gap-4 md:grid-cols-3">
          {[["Fakta yang disampaikan", "Keputusan uang kecil jarang dicatat dan baru terlihat saat evaluasi akhir bulan."], ["Interpretasi sementara AI", "Ada peluang membangun jeda singkat agar keputusan lebih mudah ditinjau."], ["Perlu dikonfirmasi", "Apakah pencatatan terasa realistis dilakukan segera setelah keputusan dibuat?"]].map(([label, text]) => <div key={label} className="rounded-2xl border border-border bg-background p-5"><p className="mb-3 text-xs font-bold uppercase text-muted-foreground">{label}</p><p className="leading-relaxed">{text}</p></div>)}
        </div>
      </TabsContent>
      <TabsContent value="focus" className="rounded-3xl border border-border bg-card p-5 sm:p-8">
        <div className="grid gap-8 md:grid-cols-[1fr_.75fr]">
          <div><p className="mb-3 text-xs font-bold uppercase text-muted-foreground">Usulan fokus</p><h3 className="text-2xl font-semibold leading-snug">Membangun kebiasaan mencatat dan meninjau keputusan</h3><p className="mt-4 text-muted-foreground">Berkaitan dengan hambatan yang disebutkan dan dapat dimulai melalui langkah kecil.</p></div>
          <div className="space-y-2" role="group" aria-label="Tanggapan terhadap usulan fokus">{["Sesuai", "Perlu dikoreksi", "Gali lebih lanjut"].map((item) => <Button key={item} variant={choice === item ? "default" : "outline"} className="h-12 w-full justify-start" onClick={() => setChoice(item)}>{choice === item ? <Check /> : <PencilLine />} {item}</Button>)}<p className="pt-2 text-sm text-muted-foreground">Pilihan Anda hanya mengubah demo ini dan tidak disimpan.</p></div>
        </div>
      </TabsContent>
      <TabsContent value="plan" className="rounded-3xl border border-border bg-card p-5 sm:p-8">
        <div className="grid gap-5 md:grid-cols-2"><div className="rounded-2xl bg-secondary p-5"><p className="mb-2 text-xs font-bold uppercase text-muted-foreground">Aktivitas hari ini</p><p className="font-semibold">Catat satu keputusan uang dan alasan di baliknya.</p><p className="mt-4 text-sm text-muted-foreground"><strong>Indikator selesai:</strong> satu catatan berisi keputusan, alasan, dan perasaan saat memilih.</p><Button className="mt-5" variant={completed ? "secondary" : "default"} onClick={() => setCompleted((value) => !value)}>{completed ? <CheckCircle2 /> : <CircleDot />} {completed ? "Ditandai selesai" : "Tandai selesai"}</Button></div><div className="space-y-4"><div className="rounded-2xl border border-border p-5"><p className="text-xs font-bold uppercase text-muted-foreground">Catatan refleksi singkat</p><p className="mt-2">“Saya memilih cepat karena ingin segera menyelesaikan urusan kecil.”</p></div><div className="rounded-2xl border border-border p-5"><p className="text-xs font-bold uppercase text-muted-foreground">Evaluasi mingguan</p><p className="mt-2">Minggu, pukul 19.00 • tinjau pola tanpa menghakimi.</p></div></div></div>
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-border p-5 sm:flex-row sm:items-center"><div className="h-2 flex-1 overflow-hidden rounded-full bg-muted"><div className="h-full w-[27%] bg-accent" /></div><span className="text-sm font-semibold">8 dari 30 hari • progres demonstrasi</span></div>
      </TabsContent>
      <p className="mt-4 text-center text-sm font-semibold text-muted-foreground">Simulasi pengalaman produk, bukan hasil analisis pribadi.</p>
    </Tabs>
  );
}

function InterestForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);
  const [done, setDone] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDone(false);
    const data = new FormData(event.currentTarget);
    const next: Record<string, string> = {};
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const chart = String(data.get("chart") ?? "");
    if (!name) next["name"] = "Masukkan nama panggilan Anda.";
    else if (name.length > 60) next["name"] = "Nama maksimal 60 karakter.";
    if (!email) next["email"] = "Masukkan email Anda.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) next["email"] = "Masukkan alamat email yang valid.";
    if (!chart) next["chart"] = "Pilih status chart Anda.";
    if (!consent) next["consent"] = "Persetujuan diperlukan untuk melanjutkan simulasi.";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      event.currentTarget.reset();
      setConsent(false);
      setDone(true);
    }
  }
  return <form className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8" onSubmit={submit} noValidate>
    <div className="mb-6 flex items-center justify-between gap-4"><div><p className="text-xs font-bold uppercase text-primary">Form simulasi</p><h3 className="mt-1 text-2xl font-semibold">Nyatakan minat Anda</h3></div><span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">Data tidak dikirim</span></div>
    <div className="space-y-5">
      <div><label htmlFor="name" className="mb-2 block text-sm font-semibold">Nama panggilan <span aria-hidden="true">*</span></label><Input id="name" name="name" maxLength={60} className="h-12 bg-background" aria-invalid={Boolean(errors["name"])} aria-describedby={errors["name"] ? "name-error" : undefined} />{errors["name"] && <p id="name-error" className="mt-1.5 text-sm text-destructive">{errors["name"]}</p>}</div>
      <div><label htmlFor="email" className="mb-2 block text-sm font-semibold">Email <span aria-hidden="true">*</span></label><Input id="email" name="email" type="email" maxLength={254} className="h-12 bg-background" aria-invalid={Boolean(errors["email"])} aria-describedby={errors["email"] ? "email-error" : undefined} />{errors["email"] && <p id="email-error" className="mt-1.5 text-sm text-destructive">{errors["email"]}</p>}</div>
      <div><label htmlFor="chart" className="mb-2 block text-sm font-semibold">Apakah Anda sudah memiliki empat chart? <span aria-hidden="true">*</span></label><select id="chart" name="chart" defaultValue="" className="h-12 w-full rounded-md border border-input bg-background px-3 text-base focus-visible:ring-2 focus-visible:ring-ring" aria-invalid={Boolean(errors["chart"])} aria-describedby={errors["chart"] ? "chart-error" : undefined}><option value="" disabled>Pilih jawaban</option><option>Sudah lengkap</option><option>Sebagian</option><option>Belum</option></select>{errors["chart"] && <p id="chart-error" className="mt-1.5 text-sm text-destructive">{errors["chart"]}</p>}</div>
      <div><div className="flex items-start gap-3"><Checkbox id="consent" checked={consent} onCheckedChange={(value) => setConsent(value === true)} className="mt-1 size-5" aria-invalid={Boolean(errors["consent"])} /><label htmlFor="consent" className="text-sm leading-relaxed">Saya setuju untuk dihubungi terkait informasi pilot ketika pengumpulan data nyata telah diaktifkan.</label></div>{errors["consent"] && <p className="mt-1.5 text-sm text-destructive">{errors["consent"]}</p>}</div>
      <Button type="submit" size="lg" className="h-12 w-full">Coba Form Minat <ArrowRight /></Button>
      {done && <div role="status" className="rounded-xl border border-primary/30 bg-secondary p-4 text-sm font-semibold"><CheckCircle2 className="mr-2 inline size-4" /> Simulasi selesai. Data belum dikirim atau disimpan.</div>}
      <p className="text-xs leading-relaxed text-muted-foreground">Form ini untuk menyatakan minat. Jadwal, ketentuan, dan akses pilot akan diinformasikan terpisah setelah integrasi resmi tersedia.</p>
    </div>
  </form>;
}

function Index() {
  return <div id="top" className="min-h-screen overflow-x-clip"><Nav /><main>
    <section className="relative border-b border-border px-4 pb-20 pt-14 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8"><div className="absolute inset-x-0 top-0 -z-10 h-full bg-[linear-gradient(180deg,var(--secondary),transparent_62%)] opacity-60" /><div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_.92fr]">
      <div><p className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/60 bg-card px-3 py-1.5 text-xs font-bold text-primary"><Sparkles className="size-3.5" /> {productConfig.status}</p><h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] sm:text-5xl lg:text-6xl">Dari banyak insight, menjadi satu langkah yang jelas.</h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{productConfig.name} dirancang untuk menyatukan empat chart, refleksi tujuh pilar, dan kondisi nyata Anda menjadi satu fokus perubahan—dengan rencana tindakan 30 hari yang dapat dipantau.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><Button size="lg" className="h-12 px-6" onClick={scrollToInterest}>Daftar Minat Pilot <ArrowRight /></Button><Button asChild variant="outline" size="lg" className="h-12 px-6"><a href="#contoh"><Eye /> Lihat Contoh Alurnya</a></Button></div><p className="mt-4 max-w-xl text-sm text-muted-foreground">Nyatakan minat untuk menerima informasi pilot. Akses peserta akan dikonfirmasi terpisah.</p><ul className="mt-8 grid gap-3 text-sm font-medium sm:grid-cols-3">{["Konteks tersimpan dalam satu alur", "Interpretasi dapat Anda koreksi", "Langkah dan progres lebih mudah ditinjau"].map((item) => <li key={item} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{item}</li>)}</ul></div><DashboardPreview />
    </div></section>

    <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8"><div className="mx-auto max-w-7xl"><SectionIntro kicker="Tantangan yang sering muncul" title="Sudah mendapat banyak insight, tetapi masih bingung mulai dari mana?" body="Setelah membaca chart, mengisi worksheet, dan berdiskusi dengan AI, tantangan berikutnya adalah menghubungkan semuanya dengan kehidupan sehari-hari." /><div className="grid border-y border-border md:grid-cols-2 lg:grid-cols-4">{problems.map(([title, text], index) => <article key={title} className="border-b border-border p-6 md:border-r lg:border-b-0 lg:p-8"><span className="mb-8 block font-display text-3xl text-accent">0{index + 1}</span><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 text-muted-foreground">{text}</p></article>)}</div><p className="mt-8 max-w-3xl text-lg font-medium">Yang dibutuhkan adalah alur yang membantu Anda meninjau, memilih, dan menjalankan langkah berikutnya.</p></div></section>

    <section className="bg-primary px-4 py-20 text-primary-foreground sm:px-6 sm:py-28 lg:px-8"><div className="mx-auto max-w-7xl"><SectionIntro kicker="Pendamping dalam satu alur" title="Satu tempat untuk merapikan pemahaman dan menjalankan perubahan." /><div className="grid gap-px overflow-hidden rounded-3xl bg-primary-foreground/20 md:grid-cols-3">{benefits.map(([Icon, title, text]) => <article key={title} className="bg-primary p-7 sm:p-9"><span className="mb-8 grid size-12 place-items-center rounded-full bg-primary-foreground/10"><Icon /></span><h3 className="text-2xl font-semibold">{title}</h3><p className="mt-4 text-primary-foreground/75">{text}</p></article>)}</div><p className="mt-8 max-w-3xl border-l-2 border-accent pl-5 text-lg">Dirancang agar Anda tidak perlu memulai percakapan dari awal setiap kali melanjutkan proses.</p></div></section>

    <section id="cara-kerja" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8"><div className="mx-auto max-w-7xl"><SectionIntro kicker="Cara kerja" title="Dari chart menuju tindakan, melalui proses yang bisa Anda tinjau." /><div className="grid gap-0 lg:grid-cols-[.7fr_1.3fr]"><div className="hidden border-r border-border lg:block"><div className="sticky top-28 max-w-sm"><Compass className="mb-6 size-12 text-accent" /><p className="text-lg text-muted-foreground">Setiap tahap memisahkan fakta, interpretasi, dan usulan tindakan agar dasar pemikiran tetap terlihat.</p></div></div><ol className="space-y-0 lg:pl-12">{steps.map(([number, title, text]) => <li key={number} className="grid gap-4 border-b border-border py-7 sm:grid-cols-[4rem_1fr]"><span className="font-display text-2xl text-accent">{number}</span><div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-2 text-muted-foreground">{text}</p></div></li>)}</ol></div><div className="mt-8 rounded-2xl border border-accent/50 bg-secondary p-5 text-sm"><strong>Catatan versi awal:</strong> chart dibuat melalui layanan terpisah lalu diunggah. Kalkulator chart internal belum termasuk dalam MVP.</div></div></section>

    <section className="bg-secondary px-4 py-20 sm:px-6 sm:py-28 lg:px-8"><div className="mx-auto max-w-7xl"><SectionIntro kicker="Tujuh pilar" title="Lihat pola Anda dari tujuh sisi kehidupan." body="Refleksi tidak berhenti pada chart. Tujuan, keyakinan, keterampilan, kebiasaan, dan lingkungan juga perlu dilihat melalui pengalaman nyata." /><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{pillars.map(([name, question], index) => <article key={name} className={`rounded-2xl border border-border bg-card p-6 ${index === 6 ? "lg:col-span-2" : ""}`}><span className="mb-6 grid size-9 place-items-center rounded-full bg-secondary text-sm font-semibold">{index + 1}</span><h3 className="text-xl font-semibold">{name}</h3><p className="mt-3 text-sm text-muted-foreground">{question}</p></article>)}</div></div></section>

    <section id="contoh" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8"><div className="mx-auto max-w-7xl"><SectionIntro center kicker="Contoh pengalaman produk" title="Lihat bagaimana sebuah refleksi menjadi langkah nyata." body={simulationData.scenario} /><ProductDemo /></div></section>

    <section id="hasil" className="border-y border-border bg-card px-4 py-20 sm:px-6 sm:py-28 lg:px-8"><div className="mx-auto max-w-7xl"><SectionIntro kicker="Keluaran yang direncanakan" title="Bukan sekadar membaca hasil. Anda punya bahan untuk melangkah." /><div className="grid gap-8 md:grid-cols-2">{[[FileCheck2, "Ringkasan empat chart dan sintesis Heaven Luck", "Heaven Luck digunakan sebagai istilah untuk rangkuman interpretatif chart, bukan kepastian nasib."], [Target, "Peta fokus perubahan", "Memisahkan keluhan, pemicu, faktor pendukung, dan usulan prioritas."], [ClipboardCheck, "Rencana tindakan 30 hari", "Berisi tujuan aktivitas, instruksi, frekuensi, dan indikator selesai."], [Compass, "Goal Clarity Map dan catatan progres", "Memuat tujuan, alasan, tenggat, indikator, hambatan, strategi, langkah pertama, dan bentuk apresiasi atas kemajuan."]].map(([Icon, title, text]) => { const I = Icon as typeof FileCheck2; return <article key={String(title)} className="flex gap-5 border-t border-border pt-6"><I className="mt-1 size-6 shrink-0 text-accent" /><div><h3 className="text-xl font-semibold">{String(title)}</h3><p className="mt-2 text-muted-foreground">{String(text)}</p></div></article>; })}</div></div></section>

    <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]"><div><p className="mb-3 text-xs font-bold uppercase text-primary">Transparansi</p><h2 className="text-3xl font-semibold leading-tight sm:text-4xl">Anda tetap memegang kendali atas prosesnya.</h2><p className="mt-5 text-muted-foreground">AI dapat keliru. Karena itu, pengalaman dirancang untuk memberi ruang tinjauan dan koreksi—bukan meminta Anda menerima semua hasil.</p></div><div className="grid gap-4 sm:grid-cols-2">{[[Eye, "Lihat dasar interpretasi", "Sumber dan keterbatasan dirancang agar dapat ditinjau."], [PencilLine, "Koreksi yang tidak sesuai", "Usulan AI tidak harus Anda terima."], [Lightbulb, "Bedakan refleksi dan fakta", "Interpretasi chart tidak disamakan dengan kondisi yang sudah dikonfirmasi."], [ShieldCheck, "Pahami penggunaan data", "Akses dan penggunaan data harus dijelaskan sebelum onboarding."]].map(([Icon, title, text]) => { const I = Icon as typeof Eye; return <article key={String(title)} className="rounded-2xl bg-secondary p-6"><I className="mb-5 size-6 text-primary" /><h3 className="text-xl font-semibold">{String(title)}</h3><p className="mt-2 text-sm text-muted-foreground">{String(text)}</p></article>; })}</div></div></section>

    <section id="minat" className="bg-secondary px-4 py-20 sm:px-6 sm:py-28 lg:px-8"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-start"><div><SectionIntro kicker="Pilot 30 hari" title="Ikut membentuk pengalaman pendampingan yang lebih terarah." body="Pilot direncanakan berlangsung selama 30 hari untuk menguji alur penggunaan dan mengumpulkan umpan balik peserta. Nyatakan minat Anda untuk menerima informasi ketika tahap berikutnya tersedia." /><p className="mb-4 font-semibold">Pilot ditujukan untuk Anda yang:</p><ul className="space-y-3">{["Memahami konteks Money Transformation.", "Memiliki atau bersedia menyiapkan empat chart sebelum onboarding.", "Bersedia menjalankan refleksi dan memberikan umpan balik."].map((item) => <li key={item} className="flex gap-3"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />{item}</li>)}</ul><div className="mt-8 rounded-2xl border border-border bg-background p-5 text-sm text-muted-foreground">Pendaftaran minat bukan persetujuan keikutsertaan, bukan pembelian, dan bukan jaminan memperoleh akses.</div></div><InterestForm /></div></section>

    <section id="faq" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.65fr_1.35fr]"><div><p className="mb-3 text-xs font-bold uppercase text-primary">Pertanyaan umum</p><h2 className="text-3xl font-semibold leading-tight sm:text-4xl">Sebelum Anda menyatakan minat.</h2><p className="mt-5 text-muted-foreground">Jawaban jujur tentang fungsi, batas, dan status produk saat ini.</p></div><Accordion type="single" collapsible className="border-t border-border">{faqItems.map((item, index) => <AccordionItem key={item.question} value={`faq-${index}`}><AccordionTrigger className="min-h-16 py-5 text-left text-base font-semibold hover:no-underline">{item.question}</AccordionTrigger><AccordionContent className="pb-6 pr-8 text-base leading-relaxed text-muted-foreground">{item.answer}</AccordionContent></AccordionItem>)}</Accordion></div></section>

    <section className="px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8"><div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12 sm:py-20"><h2 className="text-3xl font-semibold sm:text-5xl">Mulai dari satu fokus yang lebih jelas.</h2><p className="mx-auto mt-5 max-w-2xl text-lg text-primary-foreground/75">Kenali alurnya dan nyatakan minat untuk mencoba pendampingan yang menghubungkan refleksi dengan langkah sehari-hari.</p><Button size="lg" variant="secondary" className="mt-8 h-12 px-7" onClick={scrollToInterest}>Daftar Minat Pilot <ArrowRight /></Button></div></section>
  </main><footer className="border-t border-border bg-card px-4 py-12 sm:px-6 lg:px-8"><div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[.7fr_1.3fr]"><div><p className="font-display text-lg font-semibold">{productConfig.name}</p><p className="mt-2 text-xs font-bold uppercase text-primary">{productConfig.status}</p></div><div><p className="max-w-3xl text-sm text-muted-foreground">Pendamping untuk menghubungkan insight, kondisi nyata, dan langkah perubahan Anda.</p><p className="mt-5 max-w-3xl border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">AI mendampingi refleksi dan perencanaan. Interpretasi chart bukan kepastian masa depan. Produk tidak memberikan diagnosis, nasihat investasi personal, atau jaminan hasil finansial.</p><p className="mt-4 text-xs text-muted-foreground">Konsep produk oleh Aldi Wonk Aksan. Denny Santoso dan BrainBoost adalah calon mitra; belum ada pernyataan afiliasi resmi.</p></div></div></footer></div>;
}
