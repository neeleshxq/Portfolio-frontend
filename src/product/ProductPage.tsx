import { useEffect, useRef } from "react";
import { blinkitMarkup, oyoMarkup, productMarkup } from "./productMarkup";
import "./product.css";

export type ProductRoute = "/product" | "/product/blinkit-returnsync" | "/product/oyo-arrival-assist";

const markupByRoute: Record<ProductRoute, string> = {
  "/product": productMarkup,
  "/product/blinkit-returnsync": blinkitMarkup,
  "/product/oyo-arrival-assist": oyoMarkup,
};

const routeByGo: Record<string, string> = {
  home: "/",
  product: "/product",
  returnsync: "/product/blinkit-returnsync",
  oyo: "/product/oyo-arrival-assist",
};

/**
 * Product pages ported as-is from the locked prototype: same markup and
 * styles (scoped in product.css), with the prototype's widget behaviour
 * (counters, bars, free/paid toggle, price slider, OYO guest flow,
 * scroll reveal) wired up inside this component's root element.
 */
export function ProductPage({ route, navigate }: { route: ProductRoute; navigate: (path: string) => void }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const controller = new AbortController();
    const { signal } = controller;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const byId = (id: string) => root.querySelector<HTMLElement>(`#${id}`);

    // Card / back / next navigation (prototype data-go buttons).
    root.querySelectorAll<HTMLElement>("[data-go]").forEach((el) => {
      el.addEventListener("click", () => {
        const target = routeByGo[el.dataset.go ?? ""];
        if (target) navigate(target);
      }, { signal });
    });

    // Animated counters on the Product page.
    root.querySelectorAll<HTMLElement>(".count").forEach((el) => {
      const to = parseFloat(el.dataset.to ?? "0");
      const dec = parseInt(el.dataset.dec ?? "0", 10);
      const format = (v: number) =>
        v.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec });
      if (reduced) {
        el.textContent = format(to);
        return;
      }
      let t0: number | null = null;
      const tick = (t: number) => {
        if (t0 === null) t0 = t;
        const p = Math.min((t - t0) / 1300, 1);
        el.textContent = format(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1 && !signal.aborted) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });

    // Animated bars inside ReturnSync.
    root.querySelectorAll<HTMLElement>(".bar i").forEach((bar, i) => {
      bar.style.transition = "none";
      bar.style.width = "0";
      void bar.offsetWidth;
      bar.style.transition = "";
      window.setTimeout(() => {
        bar.style.width = `${bar.dataset.w ?? "0"}%`;
      }, reduced ? 0 : 150 + i * 120);
    });

    // Scroll reveal inside the case-study pages.
    const revealEls = root.querySelectorAll<HTMLElement>(
      ".hero > *, .sec > .sec-k, .overview > *, .story .scene > *:not(.split2), .story .split2 > *",
    );
    revealEls.forEach((el) => el.classList.add("reveal"));
    let revealIO: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window && !reduced) {
      revealIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("in");
            revealIO?.unobserve(entry.target);
            // Blinkit heading and card fade in together.
            const heads = root.querySelectorAll(".overview .case-head");
            if (entry.target === heads[0]) {
              const card = root.querySelector(".overview .ocard.bk");
              card?.classList.add("in");
              if (card) revealIO?.unobserve(card);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
      );
      revealEls.forEach((el) => revealIO?.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("in"));
    }

    // ReturnSync free/paid toggle (widget + phone stay in sync).
    const modes: Record<string, Record<string, string>> = {
      free: {
        picks: "346", share: "54.6%", days: "3.9 days", success: "89.6%",
        confirm: "Confirm free collection", track: "Collection with next delivery",
        route: "Route: store → home → return collected",
      },
      paid: {
        picks: "288", share: "45.4%", days: "1.8 days", success: "86.8%",
        confirm: "Pay ₹69 and schedule", track: "Quick pickup today, 6–8 PM",
        route: "Route: separate trip, today 6–8 PM",
      },
    };
    const setText = (id: string, text: string) => {
      const el = byId(id);
      if (el) el.textContent = text;
    };
    root.querySelectorAll<HTMLElement>("[data-mode]").forEach((el) => {
      el.addEventListener("click", () => {
        const d = modes[el.dataset.mode ?? ""];
        if (!d) return;
        setText("wPicks", d.picks);
        setText("wShare", d.share);
        setText("wDays", d.days);
        setText("wSuccess", d.success);
        setText("rsConfirm", d.confirm);
        setText("rsTrackText", d.track);
        setText("routeLabel", d.route);
        root.querySelectorAll<HTMLElement>("[data-mode]").forEach((b) => {
          const on = b.dataset.mode === el.dataset.mode;
          b.classList.toggle("on", on);
          b.classList.toggle("sel", on);
        });
      }, { signal });
    });
    byId("rsConfirm")?.addEventListener("click", (event) => {
      (event.currentTarget as HTMLElement).textContent = "Choice saved — track it below";
      byId("rsTrackCollect")?.classList.add("done");
    }, { signal });

    // ReturnSync price slider.
    const prices = [
      { fee: 49, blended: 45 },
      { fee: 69, blended: 36 },
      { fee: 99, blended: 22 },
    ];
    const slider = byId("priceSlider") as HTMLInputElement | null;
    const setPrice = () => {
      if (!slider) return;
      const p = prices[parseInt(slider.value, 10)];
      setText("wFee", `₹${p.fee}`);
      setText("wBlended", `₹${p.blended}`);
      setText("wSaved", `≈₹${70 - p.blended}`);
      prices.forEach((q, i) => {
        const mark = byId(`pm${i}`);
        if (mark) mark.innerHTML = q.fee === p.fee ? `<b>₹${q.fee}</b>` : `₹${q.fee}`;
      });
    };
    slider?.addEventListener("input", setPrice, { signal });
    setPrice();

    // OYO stuck-guest flow.
    const oyoSteps = [
      {
        app: "OYO · BOOKING CONFIRMED",
        title: "Your arrival card",
        small: "Shown before you travel — not buried after booking.",
        body: '<button class="opt" data-oyo-next type="button"><b>Entrance pin — corrected</b><span>Ends at the door, not the lane</span></button><button class="opt" data-oyo-next type="button"><b>Landmark + entrance photo</b><span>“Blue gate, next to the tea stall”</span></button><button class="opt" data-oyo-next type="button"><b>Lane directions</b><span>Last-200-metres walkthrough</span></button>',
        cta: "I’m on my way →",
      },
      {
        app: "OYO · ARRIVAL ASSIST",
        title: "Near the hotel for 10 minutes?",
        small: "You’re close but haven’t checked in. We detected a stuck guest — no call needed.",
        body: '<button class="opt" data-oyo-next type="button"><b>Share location with owner</b><span>Owner sees exactly where you are</span></button><button class="opt" data-oyo-next type="button"><b>Call owner</b><span>Direct line, not the front desk</span></button><button class="opt" data-oyo-next type="button"><b>I can’t find it</b><span>We’ll guide you in</span></button>',
        cta: null,
      },
      {
        app: "OYO · OWNER GUIDING YOU",
        title: "“Walk past the tea stall…”",
        small: "Voice notes for crowded lanes, where text directions fail.",
        body: '<div class="voice" id="voiceNote"><button class="play" id="voicePlay" type="button" aria-label="Play voice note">▶</button><div class="wave"><i style="height:10px"></i><i style="height:18px"></i><i style="height:26px"></i><i style="height:14px"></i><i style="height:22px"></i><i style="height:30px"></i><i style="height:16px"></i><i style="height:24px"></i><i style="height:12px"></i><i style="height:20px"></i></div><span>0:12</span></div><button class="opt" data-oyo-next type="button"><b>I can see the blue gate</b><span>Almost there</span></button>',
        cta: null,
      },
      {
        app: "OYO · CHECKED IN",
        title: "You made it to the door ",
        small: "Arrival Assist closes the loop — and the pin fix stays for the next guest.",
        body: '<div class="track" style="border-top:0;margin-top:0;padding-top:0"><div class="done"><i></i>Booking confirmed</div><div class="done"><i></i>Stuck guest detected</div><div class="done"><i></i>Owner guided you in</div><div class="done"><i></i>Checked in</div></div>',
        cta: "↺ Replay the flow",
      },
    ];
    const oyoScreen = byId("oyoScreen");
    const oyoDots = byId("oyoDots");
    const oyoPrev = byId("oyoPrev") as HTMLButtonElement | null;
    const oyoNext = byId("oyoNext");
    let oyoIdx = 0;
    const renderOyo = () => {
      if (!oyoScreen || !oyoDots) return;
      const s = oyoSteps[oyoIdx];
      oyoScreen.innerHTML =
        `<div class="notch" aria-hidden="true"></div><div class="app">${s.app}</div>` +
        `<h5>${s.title}</h5><p class="small">${s.small}</p>${s.body}` +
        (s.cta ? `<button class="confirm" data-oyo-next type="button">${s.cta}</button>` : "");
      oyoScreen.querySelectorAll<HTMLElement>("[data-oyo-next]").forEach((b) => {
        b.addEventListener("click", () => {
          oyoIdx = (oyoIdx + 1) % oyoSteps.length;
          renderOyo();
        }, { signal });
      });
      const voicePlay = byId("voicePlay");
      voicePlay?.addEventListener("click", () => {
        const playing = byId("voiceNote")?.classList.toggle("playing");
        voicePlay.textContent = playing ? "" : "▶";
      }, { signal });
      Array.from(oyoDots.children).forEach((d, i) => d.classList.toggle("on", i === oyoIdx));
      if (oyoPrev) oyoPrev.disabled = oyoIdx === 0;
      if (oyoNext) oyoNext.textContent = oyoIdx === oyoSteps.length - 1 ? "↺ Restart" : "Next step →";
    };
    if (oyoScreen && oyoDots) {
      oyoSteps.forEach((_, i) => {
        const d = document.createElement("i");
        d.setAttribute("role", "button");
        d.setAttribute("aria-label", `Step ${i + 1}`);
        d.addEventListener("click", () => {
          oyoIdx = i;
          renderOyo();
        }, { signal });
        oyoDots.appendChild(d);
      });
      oyoPrev?.addEventListener("click", () => {
        if (oyoIdx > 0) {
          oyoIdx -= 1;
          renderOyo();
        }
      }, { signal });
      oyoNext?.addEventListener("click", () => {
        oyoIdx = (oyoIdx + 1) % oyoSteps.length;
        renderOyo();
      }, { signal });
      renderOyo();
    }

    return () => {
      controller.abort();
      revealIO?.disconnect();
    };
  }, [route, navigate]);

  return (
    <div
      ref={rootRef}
      className="product-root"
      dangerouslySetInnerHTML={{ __html: markupByRoute[route] }}
    />
  );
}
