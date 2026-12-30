import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/config/seo";

export const metadata = pageMetadata(
  "Comelit-PAC | CCTV, Access Control & Door Entry",
  "Explore Comelit-PAC CCTV cameras, video recorders, intercoms and PAC access control with Parking Technical Services in Southern California.",
  "/accesscontrol/comelit-pac",
);

const solutions = [
  {
    name: "PAC access control",
    category: "Across your building",
    description: "Controllers, readers and credentials for managing who can enter. Explore options for individual doors and larger residential or commercial sites.",
    image: "access-control.webp",
    width: 1296,
    height: 864,
    alt: "PAC access controller from the Comelit-PAC range",
  },
  {
    name: "Ultra entry panels",
    category: "At the entrance",
    description: "Modular audio and video entry panels for new projects and upgrades. Explore a configuration suited to your entrances, residents and visitor traffic.",
    image: "ultra.webp",
    width: 1000,
    height: 1000,
    alt: "Visitor using a Comelit Ultra video entry panel",
  },
  {
    name: "Readers & credentials",
    category: "Everyday entry",
    description: "PAC reader and credential options include cards, fobs and compatible mobile access. Match the technology to your users and existing system.",
    image: "pac-readers.webp",
    width: 1084,
    height: 1088,
    alt: "PAC access-control keypad reader",
  },

];

const entryDevices = [
  {
    name: "3one6 Touch & Sense",
    category: "Outdoor entry panels",
    description: "Stainless-steel entry panels in two versions: Touch, with an 8-inch touchscreen, and Sense, with capacitive controls. The Touch version is pictured.",
    source: "https://comelit-pac.co.uk/installer/products/door-entry-systems/3one6/",
    image: "3one6-touch-product.webp",
    width: 1296,
    height: 864,
    productRender: true,
    alt: "Comelit 3one6 Touch entrance panel with an 8-inch touchscreen",
  },
  {
    name: "7TOP video door monitor",
    category: "ViP indoor monitor",
    description: "A 7-inch touchscreen monitor for Comelit ViP systems, with built-in Wi-Fi and a physical door-release button. See and speak with visitors from inside the property.",
    source: "https://comelit-pac.co.uk/installer/products/door-entry-systems/7top/",
    image: "7top-product.png",
    width: 2000,
    height: 2000,
    productRender: true,
    alt: "Comelit 7TOP indoor video monitor showing a visitor call",
  },
  {
    name: "Emergency call panels",
    category: "Parking & shared spaces",
    description: "Dedicated communication panels for assistance points in parking facilities and other public or private areas.",
    image: "emergency-panel.webp",
    width: 1296,
    height: 864,
    alt: "Comelit emergency call panel illustrated in a parking garage",
  },
];

const cctvRanges = [
  {
    name: "NEXT",
    subtitle: "Everyday coverage. A practical foundation.",
    description: "IP cameras and video recorders for small and medium installations. Turret and bullet camera options let you plan coverage around entrances, drive lanes and shared areas.",
    image: "cctv-next.webp",
    alt: "Comelit NEXT bullet and turret cameras with video recorders",
    features: ["Turret & bullet cameras", "Fixed & motorized lens options", "Network video recording"],
  },
  {
    name: "ADVANCE",
    subtitle: "More coverage. More detail. More control.",
    description: "A professional range for larger or more demanding sites, with panoramic and PTZ options. Selected models support people and vehicle classification, line-crossing alerts and intrusion detection.",
    image: "cctv-advance.webp",
    alt: "Comelit ADVANCE turret, bullet, panoramic and PTZ cameras with recorders",
    features: ["PTZ & panoramic options", "Model-specific video analytics", "Scalable recording options"],
  },
];

function EntryDeviceCard({ device }: { device: typeof entryDevices[number] }) {
  return (
    <article className="overflow-hidden border border-slate-200 bg-white">
      <div className="relative aspect-square overflow-hidden border-b border-slate-100 bg-slate-50">
        <Image src={`/images/comelit/${device.image}`} alt={device.alt} fill quality={95} sizes="(max-width: 767px) 100vw, 500px" className={"productRender" in device ? "object-contain p-4 scale-[1.35]" : "object-cover"} />
      </div>
      <div className="p-6">
        <p className="text-xs uppercase tracking-wider text-slate-500">{device.category}</p>
        <h3 className="mt-3 text-xl">{device.name}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">{device.description}</p>
        {"source" in device && <a href={device.source} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-blue-700 underline underline-offset-4">Manufacturer details <span aria-hidden="true">↗</span><span className="sr-only"> for {device.name} (opens in a new tab)</span></a>}
      </div>
    </article>
  );
}

export default function ComelitPage() {
  return (
    <div className="bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 sm:py-20 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-700">Access. Communication. Surveillance.</p>
            <h1 className="mt-5 text-5xl sm:text-6xl">Comelit-PAC</h1>
            <p className="mt-5 max-w-lg text-2xl font-medium leading-snug text-slate-800 sm:text-3xl">A better welcome.<br />A more connected property.</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">Explore Comelit-PAC access control, video door entry and CCTV with Parking Technical Services. Build a clearer picture of your property, from who enters to what happens around it.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact-2" className="site-button">Request a Quote <span aria-hidden="true" className="ml-3">→</span></Link>
              <a href="#solutions" className="inline-flex min-h-[46px] items-center rounded-sm border border-slate-300 px-6 py-3 text-sm font-medium hover:bg-white">Explore Solutions</a>
            </div>
          </div>
          <figure className="overflow-hidden rounded-sm border border-slate-200 bg-white">
            <div className="flex items-center justify-between gap-4 bg-slate-900 px-6 py-5">
              <Image src="/images/comelit/logo.svg" alt="Comelit-PAC" width={121} height={20} className="h-6 w-auto" priority />
              <span className="text-xs tracking-wide text-white">Connected security solutions</span>
            </div>
            <Image src="/images/comelit/steeltouch.webp" alt="Comelit SteelTouch door entry panel with touchscreen keypad" width={1296} height={864} sizes="(max-width: 1023px) 100vw, 600px" className="h-auto w-full" priority />
            <figcaption className="px-6 py-4 text-sm text-slate-600">SteelTouch door entry panel</figcaption>
          </figure>
        </div>
      </section>

      <nav aria-label="Comelit-PAC product sections" className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-1 px-6 py-4 text-sm font-medium text-slate-600">
          {[["Access control", "solutions"], ["CCTV & recording", "cctv"], ["Door entry devices", "door-entry"], ["Software & mobile", "software"]].map(([label, id]) => (
            <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center hover:text-blue-700 hover:underline underline-offset-4">{label}</a>
          ))}
        </div>
      </nav>

      <section id="solutions" aria-labelledby="solutions-heading" className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-700">From the front door to the building</p>
        <h2 id="solutions-heading" className="mt-4 max-w-2xl text-3xl sm:text-4xl">Access and entry, working together.</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {solutions.map((solution) => (
            <article key={solution.name} className="overflow-hidden border border-slate-200 bg-white">
              <div className="relative aspect-square overflow-hidden bg-slate-100">
                <Image src={`/images/comelit/${solution.image}`} alt={solution.alt} width={solution.width} height={solution.height} sizes="(max-width: 767px) 100vw, 400px" className="h-full w-full object-cover" />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-wider text-slate-500">{solution.category}</p>
                <h3 className="mt-3 text-xl">{solution.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{solution.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="cctv" aria-labelledby="cctv-heading" className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-700">CCTV &amp; video recording</p>
              <h2 id="cctv-heading" className="mt-4 max-w-2xl text-3xl sm:text-4xl">See more of what matters.</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-600">Explore camera coverage, recording and remote viewing for your parking facility, residential community or commercial property.</p>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {cctvRanges.map((range) => (
              <article key={range.name} className="overflow-hidden border border-slate-200 bg-white">
                <div className="border-b border-slate-100 bg-white px-5 pt-6">
                  <Image src={`/images/comelit/${range.image}`} alt={range.alt} width={1296} height={864} sizes="(max-width: 767px) 100vw, 600px" className="h-auto w-full object-contain" />
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-xs uppercase tracking-[0.18em] text-blue-700">Comelit CCTV</p>
                  <h3 className="mt-3 text-3xl">{range.name}</h3>
                  <p className="mt-3 text-lg font-medium text-slate-800">{range.subtitle}</p>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{range.description}</p>
                  <ul className="mt-5 space-y-3 border-t border-slate-200 pt-5 text-sm text-slate-700">
                    {range.features.map((feature) => <li key={feature} className="flex items-start gap-3"><span aria-hidden="true" className="text-blue-700">✓</span>{feature}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-3">
            {[
              ["Record & review", "Network video recorders keep footage available for playback. Storage and channel capacity are selected for the site."],
              ["Find relevant events", "Compatible analytics and event-search tools help your team review activity around the property."],
              ["Stay connected", "The Comelit CCTV App provides live viewing, playback and event notifications with compatible equipment."],
            ].map(([title, description]) => (
              <div key={title}><h3 className="text-lg">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{description}</p></div>
            ))}
          </div>
          <Link href="/contact-2" className="site-button mt-8">Discuss CCTV for Your Property <span aria-hidden="true" className="ml-3">→</span></Link>
        </div>
      </section>

      <section id="door-entry" aria-labelledby="entry-heading" className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-700">Entry panels, monitors &amp; assistance</p>
        <h2 id="entry-heading" className="mt-4 max-w-2xl text-3xl sm:text-4xl">The right device at every point of entry.</h2>
        <p className="mt-5 max-w-2xl leading-7 text-slate-600">From a touchscreen at the entrance to an indoor video monitor or parking assistance point, explore the devices that make communication easier.</p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {entryDevices.map((device) => <EntryDeviceCard key={device.name} device={device} />)}
        </div>
      </section>

      <section id="software" aria-labelledby="mobile-heading" className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:py-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-700">Software &amp; connected access</p>
            <h2 id="mobile-heading" className="mt-4 text-3xl sm:text-4xl">Keep access in your hands.</h2>
            <p className="mt-5 max-w-lg leading-7 text-slate-600">PAC Access Central provides tools for managing access permissions and reviewing activity. Compatible Comelit door entry systems add visitor video calls and remote opening.</p>
          </div>
          <div className="grid content-center gap-5">
            {[
              ["See who’s calling", "Speak with visitors before allowing entry."],
              ["Manage everyday access", "Open compatible doors and gates remotely."],
              ["Manage permissions", "Review access activity and update user permissions with PAC software."],
            ].map(([title, description]) => (
              <div key={title} className="border-b border-slate-200 pb-5">
                <h3 className="text-lg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16 text-center sm:py-20">
        <h2 className="text-3xl sm:text-4xl">Let’s plan your security system.</h2>
        <p className="mt-5 leading-7 text-slate-600">Talk with PTS about your entrances, camera coverage, existing equipment and access needs. We’ll help you explore the right approach for your property.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <Link href="/contact-2" className="site-button">Request a Quote</Link>
          <a href="tel:9518404324" className="inline-flex min-h-[46px] items-center px-4 py-3 text-sm font-medium text-blue-700 hover:underline">Call (951) 840-4324</a>
        </div>
        <a href="https://comelit-pac.co.uk/" target="_blank" rel="noopener noreferrer" className="mt-7 inline-block text-sm text-blue-700 underline underline-offset-4">Explore Comelit-PAC <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
        <p className="mt-8 text-xs leading-6 text-slate-500">Product images courtesy of Comelit Group. Models, availability, analytics, mobile features and integrations are reviewed for each project.</p>
      </section>
    </div>
  );
}
