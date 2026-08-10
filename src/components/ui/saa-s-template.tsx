"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Boxes,
  Code2,
  Copy,
  CreditCard,
  Home,
  Layers,
  Menu,
  Palette,
  Search,
  Settings,
  Users,
  X,
  Zap,
} from "lucide-react";

import HoverRevealCards, { type CardItem } from "@/components/ui/cards";
import { EmberLogo } from "@/components/ui/ember-logo";
import { cn } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

function EmberBorderTravel({ id }: { id: string }) {
  const gradientId = `ember-stroke-${id}`;

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-data-[active]:opacity-100"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c2783a" />
          <stop offset="50%" stopColor="#f0c27a" />
          <stop offset="100%" stopColor="#e8a86a" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        rx="11"
        ry="11"
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        pathLength="100"
        strokeDasharray="28 72"
        strokeLinecap="round"
        className="animate-ember-border-travel h-[calc(100%-2px)] w-[calc(100%-2px)]"
      />
    </svg>
  );
}

function useTapActive<T extends string | number>() {
  const [activeId, setActiveId] = React.useState<T | null>(null);

  const getTapProps = React.useCallback(
    (id: T) => ({
      "data-active": activeId === id ? true : undefined,
      onPointerUp: (event: React.PointerEvent) => {
        if (event.pointerType === "mouse") return;
        setActiveId((current) => (current === id ? null : id));
      },
    }),
    [activeId]
  );

  return { activeId, getTapProps };
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "ghost" | "gradient";
  size?: "default" | "sm" | "lg";
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "default",
      size = "default",
      className = "",
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

    const variants = {
      default: "bg-white text-black hover:bg-gray-100",
      secondary: "bg-gray-800 text-white hover:bg-gray-700",
      ghost: "hover:bg-gray-800/50 text-white",
      gradient:
        "bg-gradient-to-b from-white via-white/95 to-white/60 text-black hover:scale-105 active:scale-95",
    };

    const sizes = {
      default: "h-10 px-4 py-2 text-sm",
      sm: "h-10 px-5 text-sm",
      lg: "h-12 px-8 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

const Navigation = React.memo(() => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="relative z-20 w-full px-4 pt-4 md:px-6 md:pt-5">
      <nav className="relative mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 backdrop-blur-md md:px-4">
        <div className="flex items-center gap-2.5">
          <EmberLogo
            glowing
            className="gap-2.5"
            wordmarkClassName="hidden sm:inline"
          />
        </div>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 md:flex">
          <a
            href="#getting-started"
            className="text-sm text-white/55 transition-colors hover:text-white"
          >
            Getting started
          </a>
          <a
            href="#components"
            className="text-sm text-white/55 transition-colors hover:text-white"
          >
            Components
          </a>
          <a
            href="#documentation"
            className="text-sm text-white/55 transition-colors hover:text-white"
          >
            Documentation
          </a>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="#documentation"
            className="px-3 py-1.5 text-sm text-white/60 transition-colors hover:text-white"
          >
            Sign in
          </a>
          <a
            href="#documentation"
            className="rounded-full bg-gradient-to-b from-[#e8a86a] to-[#c2783a] px-4 py-1.5 text-sm font-medium text-black shadow-[0_0_24px_rgba(194,120,58,0.45)] transition-transform hover:scale-[1.03]"
          >
            Sign Up
          </a>
        </div>

        <button
          type="button"
          className="text-white md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mx-auto mt-2 max-w-5xl rounded-2xl border border-white/10 bg-black/95 px-5 py-4 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-3">
              <a
                href="#getting-started"
                className="py-1 text-sm text-white/60 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                Getting started
              </a>
              <a
                href="#components"
                className="py-1 text-sm text-white/60 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                Components
              </a>
              <a
                href="#documentation"
                className="py-1 text-sm text-white/60 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                Documentation
              </a>
              <div className="flex flex-col gap-2 border-t border-white/10 pt-3">
                <a href="#documentation" onClick={() => setMobileMenuOpen(false)}>
                  <Button type="button" variant="ghost" size="sm">
                    Sign in
                  </Button>
                </a>
                <a href="#documentation" onClick={() => setMobileMenuOpen(false)}>
                  <Button type="button" variant="default" size="sm">
                    Sign Up
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
});

Navigation.displayName = "Navigation";

const chartPoints = [
  [0, 72],
  [40, 58],
  [80, 64],
  [120, 42],
  [160, 50],
  [200, 28],
  [240, 36],
  [280, 18],
  [320, 26],
  [360, 12],
  [400, 20],
];

const areaPath = `M0,100 ${chartPoints.map(([x, y]) => `L${x},${y}`).join(" ")} L400,100 Z`;
const linePath = `M${chartPoints.map(([x, y]) => `${x},${y}`).join(" L")}`;

const DashboardPreview = React.memo(() => {
  return (
    <div
      className="relative z-10 overflow-hidden rounded-xl border border-white/10 bg-[#0c0c0c] shadow-2xl"
      aria-hidden="true"
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <div className="ml-3 flex h-6 flex-1 items-center rounded-md bg-white/5 px-3 text-[11px] text-white/30">
          app.acme.dev/dashboard
        </div>
      </div>

      <div className="flex min-h-[340px] md:min-h-[420px]">
        <aside className="hidden w-48 shrink-0 flex-col border-r border-white/10 bg-[#0a0a0a] p-3 sm:flex">
          <div className="mb-5 px-2 text-sm font-semibold tracking-tight text-white">
            Acme
          </div>
          <nav className="flex flex-col gap-1 text-[13px]">
            {[
              { icon: Home, label: "Overview", active: true },
              { icon: BarChart3, label: "Analytics" },
              { icon: Users, label: "Customers" },
              { icon: CreditCard, label: "Billing" },
              { icon: Settings, label: "Settings" },
            ].map(({ icon: Icon, label, active }) => (
              <div
                key={label}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-2.5 py-2",
                  active
                    ? "bg-[#c2783a]/15 text-[#e8a86a]"
                    : "text-white/45"
                )}
              >
                <Icon size={15} />
                {label}
              </div>
            ))}
          </nav>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
            <div className="flex h-8 w-full max-w-[220px] items-center gap-2 rounded-md border border-white/10 bg-white/5 px-2.5 text-xs text-white/35">
              <Search size={13} />
              Search…
            </div>
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-md border border-white/10 text-white/50">
                <Bell size={14} />
              </div>
              <div className="size-8 rounded-full bg-gradient-to-br from-[#c2783a] to-[#6b3f1f]" />
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-4 p-4">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                { label: "Revenue", value: "$48.2k", delta: "+12.4%" },
                { label: "Active users", value: "12,480", delta: "+8.1%" },
                { label: "Conversion", value: "3.8%", delta: "+0.6%" },
                { label: "Churn", value: "1.2%", delta: "-0.3%" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-white/10 bg-white/[0.03] p-3"
                >
                  <div className="text-[11px] text-white/40">{stat.label}</div>
                  <div className="mt-1 text-lg font-semibold tracking-tight text-white">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[11px] text-[#e8a86a]">
                    {stat.delta}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid flex-1 gap-3 lg:grid-cols-[1.4fr_1fr]">
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                <div className="mb-3 flex items-center justify-between">
                  <div className="text-sm font-medium text-white">
                    Revenue trend
                  </div>
                  <div className="text-[11px] text-white/35">Last 30 days</div>
                </div>
                <svg
                  viewBox="0 0 400 100"
                  className="h-28 w-full md:h-36"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#c2783a" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#c2783a" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d={areaPath} fill="url(#chartFill)" />
                  <path
                    d={linePath}
                    fill="none"
                    stroke="#e8a86a"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>

              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                <div className="mb-3 text-sm font-medium text-white">
                  Recent activity
                </div>
                <div className="flex flex-col gap-2.5">
                  {[
                    { name: "Nora Chen", action: "Upgraded to Pro", time: "2m" },
                    { name: "Acme Labs", action: "New workspace", time: "18m" },
                    { name: "Leo Park", action: "Invited 4 members", time: "1h" },
                    { name: "Stripe", action: "Payment received", time: "3h" },
                  ].map((item) => (
                    <div
                      key={item.name + item.time}
                      className="flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-xs font-medium text-white/85">
                          {item.name}
                        </div>
                        <div className="truncate text-[11px] text-white/40">
                          {item.action}
                        </div>
                      </div>
                      <div className="shrink-0 text-[11px] text-white/30">
                        {item.time}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

DashboardPreview.displayName = "DashboardPreview";

const Hero = React.memo(() => {
  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-[#070707]">
      {/* Soft ambient glows */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute top-[-10%] left-1/2 h-[420px] w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(194,120,58,0.22)_0%,transparent_68%)] blur-3xl" />
        <div className="absolute bottom-[10%] left-1/2 h-[520px] w-[85%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,168,106,0.22)_0%,rgba(194,120,58,0.08)_40%,transparent_70%)] blur-3xl" />
      </div>

      <Navigation />

      <motion.div
        className="relative z-10 flex flex-1 flex-col items-center px-6 pt-14 md:pt-16"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={fadeUp}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-5 max-w-3xl text-center text-4xl leading-[1.08] font-semibold tracking-tight md:text-5xl lg:text-6xl"
        >
          <span className="text-white">Give your big idea</span>
          <br />
          <span className="bg-gradient-to-b from-white via-[#f0e6d8] to-[#c4a27a] bg-clip-text text-transparent">
            the website it deserves
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-9 max-w-xl text-center text-sm leading-relaxed text-white/55 md:text-base"
        >
          Ember is a warm, ready-to-ship landing kit — paste it into your
          Next.js app, swap the brand, and launch with confidence.
        </motion.p>

        <motion.a
          href="#documentation"
          variants={fadeUp}
          transition={{ duration: 0.55, ease: "easeOut" }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="relative z-10 mb-12 rounded-full bg-white px-7 py-3 text-sm font-semibold text-black shadow-[0_0_40px_rgba(255,255,255,0.12)]"
          aria-label="Get started with the template"
        >
          Get started
        </motion.a>

        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative mt-auto w-full max-w-5xl flex-1 px-0 md:px-4"
        >
          <div
            className="pointer-events-none absolute top-[-18%] left-1/2 z-0 h-56 w-[95%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,168,106,0.35)_0%,rgba(194,120,58,0.12)_45%,transparent_72%)] blur-2xl"
            aria-hidden="true"
          />
          <div className="relative z-10 mx-auto w-full max-w-4xl">
            <DashboardPreview />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
});

Hero.displayName = "Hero";

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  align?: "center" | "left" | "right";
}) {
  return (
    <motion.div
      className={cn(
        "mb-14 max-w-2xl",
        align === "center" && "mx-auto text-center",
        align === "left" && "mr-auto text-left",
        align === "right" && "ml-auto text-right"
      )}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <p className="mb-3 text-xs font-medium tracking-[0.18em] text-[#e8a86a] uppercase">
        {eyebrow}
      </p>
      <h2 className="mb-4 text-3xl font-medium tracking-tighter md:text-4xl">
        <span className="bg-gradient-to-b from-white via-white to-white/60 bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      <p className="text-sm text-gray-400 md:text-base">{description}</p>
    </motion.div>
  );
}

const emberHighlightItems: CardItem[] = [
  {
    id: 1,
    title: "Refined glow",
    subtitle: "Atmosphere",
    imageUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Composable sections",
    subtitle: "Layout",
    imageUrl:
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Ship-ready defaults",
    subtitle: "Velocity",
    imageUrl:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Living dashboard",
    subtitle: "Product",
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
];

const NewVersion = React.memo(() => {
  return (
    <section
      id="new-version"
      className="scroll-mt-24 border-t border-white/5 px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Ember 2.0"
          title={
            <>
              Sharper, faster, <br className="hidden sm:block" />
              ready for launch
            </>
          }
          description="The latest Ember kit ships a rebuilt dashboard preview, warmer accents, and layout blocks tuned for modern SaaS launches."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <HoverRevealCards
            items={emberHighlightItems}
            className="mx-auto max-w-6xl p-0"
          />
        </motion.div>
      </div>
    </section>
  );
});

NewVersion.displayName = "NewVersion";

const GettingStarted = React.memo(() => {
  const { getTapProps } = useTapActive<string>();

  return (
    <section
      id="getting-started"
      className="scroll-mt-24 border-t border-white/5 px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          align="left"
          eyebrow="Getting started"
          title={
            <>
              From blank repo <br className="hidden sm:block" />
              to live page in minutes
            </>
          }
          description="Ember is a copy-paste landing kit for React, shadcn/ui, and Tailwind — no lock-in, no custom runtime."
        />

        <motion.ol
          className="grid gap-4 sm:grid-cols-2 md:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {[
            {
              step: "01",
              title: "Drop it in",
              body: "Paste the Ember components into your Next.js app and keep your existing design tokens.",
            },
            {
              step: "02",
              title: "Make it yours",
              body: "Swap the brand name, rewrite the pitch, and point CTAs at your signup flow.",
            },
            {
              step: "03",
              title: "Launch warm",
              body: "Ship a cohesive dark landing page with the amber glow your product deserves.",
            },
          ].map((item) => (
            <motion.li
              key={item.step}
              className="group relative touch-manipulation"
              variants={fadeUp}
              transition={{ duration: 0.45, ease: "easeOut" }}
              {...getTapProps(item.step)}
            >
              <div className="relative flex min-h-[28rem] flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0a] bg-gradient-to-b from-white/[0.04] to-transparent p-6 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#c2783a]/40 group-hover:shadow-[0_0_32px_rgba(194,120,58,0.22)] group-data-[active]:-translate-y-1 group-data-[active]:border-[#c2783a]/40 group-data-[active]:shadow-[0_0_32px_rgba(194,120,58,0.22)] md:min-h-[32rem] md:p-8">
                <EmberBorderTravel id={item.step} />

                <div className="relative z-10 flex min-h-0 flex-1 flex-col">
                  <div className="text-4xl font-medium tracking-tight text-[#e8a86a] transition-colors duration-500 group-hover:text-[#f0c27a] group-data-[active]:text-[#f0c27a] md:text-5xl">
                    {item.step}
                  </div>
                  <h3 className="mt-3 text-xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-auto pt-8 text-base leading-relaxed text-gray-400 md:text-lg">
                    {item.body}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ol>

        <motion.div
          className="mt-4 flex w-full flex-col items-start justify-between gap-6 rounded-xl border border-white/10 bg-[#0a0a0a] bg-gradient-to-b from-white/[0.04] to-transparent px-6 py-5 sm:flex-row sm:items-center md:px-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
            <div className="flex items-center -space-x-3" aria-hidden="true">
              {[
                "/avatars/avatar-1.jpg",
                "/avatars/avatar-2.jpg",
                "/avatars/avatar-3.jpg",
              ].map((src, index) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  width={32}
                  height={32}
                  className="size-8 rounded-full border-2 border-[#0a0a0a] object-cover"
                  style={{ zIndex: 3 - index }}
                />
              ))}
            </div>
            <p className="max-w-md text-sm leading-snug text-white/75">
              Align with Business that{" "}
              <span className="font-bold text-white">Chooses Quality</span>
            </p>
          </div>

          <a
            href="#documentation"
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-gradient-to-b from-[#e8a86a] to-[#c2783a] py-1 pr-4 pl-1 text-black shadow-[0_0_24px_rgba(194,120,58,0.45)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-black/15">
              <ArrowRight size={14} />
            </span>
            <span className="text-xs font-medium tracking-wide">
              Start Now
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
});

GettingStarted.displayName = "GettingStarted";

const ComponentsSection = React.memo(() => {
  const { getTapProps } = useTapActive<string>();

  return (
    <section
      id="components"
      className="scroll-mt-24 border-t border-white/5 px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Components"
          title={
            <>
              Everything a launch <br className="hidden sm:block" />
              page needs
            </>
          }
          description="A focused set of blocks — navigation, hero, product preview, features, and docs — designed to feel like one product."
        />

        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {[
            {
              icon: Palette,
              title: "Brand-ready hero",
              body: "Gradient type, announcement pill, and a product stage that holds attention.",
            },
            {
              icon: Boxes,
              title: "Dashboard preview",
              body: "A living SaaS screen with metrics, charts, and activity — no stock photos.",
            },
            {
              icon: Code2,
              title: "shadcn-friendly",
              body: "Built for the same folder structure and utility patterns you already use.",
            },
            {
              icon: Copy,
              title: "Copy-paste first",
              body: "Own the code. No npm package maze — just components you can edit freely.",
            },
            {
              icon: Layers,
              title: "Section rhythm",
              body: "Consistent spacing and type scale so new blocks never feel bolted on.",
            },
            {
              icon: Zap,
              title: "Motion, lightly",
              body: "Subtle entrance and menu transitions that add presence without noise.",
            },
          ].map(({ icon: Icon, title, body }, index) => (
            <motion.div
              key={title}
              className="group relative touch-manipulation"
              variants={fadeUp}
              transition={{ duration: 0.45, ease: "easeOut" }}
              {...getTapProps(title)}
            >
              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0a] bg-gradient-to-b from-white/[0.04] to-transparent p-6 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#c2783a]/40 group-hover:shadow-[0_0_32px_rgba(194,120,58,0.22)] group-data-[active]:-translate-y-1 group-data-[active]:border-[#c2783a]/40 group-data-[active]:shadow-[0_0_32px_rgba(194,120,58,0.22)]">
                <EmberBorderTravel id={`comp-${index}`} />

                <div className="relative z-10">
                  <div className="mb-4 flex size-10 items-center justify-center rounded-lg border border-white/10 bg-black text-white/70 transition-colors duration-500 group-hover:border-[#c2783a]/40 group-hover:text-[#e8a86a] group-data-[active]:border-[#c2783a]/40 group-data-[active]:text-[#e8a86a]">
                    <Icon size={18} />
                  </div>
                  <h3 className="mb-2 text-base font-medium text-white">
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-400">{body}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
});

ComponentsSection.displayName = "ComponentsSection";

const Documentation = React.memo(() => {
  return (
    <section
      id="documentation"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/5 px-6 py-24 md:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(194,120,58,0.2)_0%,transparent_60%)]"
        aria-hidden="true"
      />
      <motion.div
        className="relative mx-auto flex max-w-5xl flex-col items-center text-center"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <h2 className="mb-4 text-3xl font-medium tracking-tighter md:text-4xl lg:text-5xl">
          <span className="bg-gradient-to-b from-white via-white to-white/60 bg-clip-text text-transparent">
            Clear docs. Fast adoption.
          </span>
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-sm text-gray-400 md:text-base">
          Follow the Ember guide to wire routes, swap brand copy, and extend
          the dashboard preview for your own product story.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button type="button" variant="gradient" size="lg" className="rounded-lg">
            Read the docs
            <ArrowRight size={16} />
          </Button>
          <Button type="button" variant="ghost" size="lg" className="rounded-lg">
            Browse examples
          </Button>
        </div>
      </motion.div>
    </section>
  );
});

Documentation.displayName = "Documentation";

const Footer = React.memo(() => {
  return (
    <footer className="border-t border-white/10 px-6 py-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <EmberLogo className="mb-3" markClassName="size-7" />
          <p className="text-sm leading-relaxed text-gray-400">
            The warm landing kit for product teams who want a site as sharp as
            the idea behind it.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          <div>
            <div className="mb-3 text-xs font-medium tracking-[0.14em] text-white/40 uppercase">
              Product
            </div>
            <ul className="flex flex-col gap-2 text-sm text-gray-400">
              <li>
                <a href="#getting-started" className="hover:text-white">
                  Getting started
                </a>
              </li>
              <li>
                <a href="#components" className="hover:text-white">
                  Components
                </a>
              </li>
              <li>
                <a href="#documentation" className="hover:text-white">
                  Documentation
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="mb-3 text-xs font-medium tracking-[0.14em] text-white/40 uppercase">
              Company
            </div>
            <ul className="flex flex-col gap-2 text-sm text-gray-400">
              <li>
                <a href="#new-version" className="hover:text-white">
                  Changelog
                </a>
              </li>
              <li>
                <span className="cursor-default">Pricing</span>
              </li>
              <li>
                <span className="cursor-default">Contact</span>
              </li>
            </ul>
          </div>
          <div>
            <div className="mb-3 text-xs font-medium tracking-[0.14em] text-white/40 uppercase">
              Legal
            </div>
            <ul className="flex flex-col gap-2 text-sm text-gray-400">
              <li>
                <span className="cursor-default">Privacy</span>
              </li>
              <li>
                <span className="cursor-default">Terms</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-5xl border-t border-white/10 pt-6 text-xs text-white/30">
        © {new Date().getFullYear()} Ember. Built for ideas that deserve a home.
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";

export default function SaaSTemplate() {
  return (
    <main className="min-h-screen bg-black font-[family-name:var(--font-poppins)] text-white">
      <Hero />
      <NewVersion />
      <GettingStarted />
      <ComponentsSection />
      <Documentation />
      <Footer />
    </main>
  );
}
