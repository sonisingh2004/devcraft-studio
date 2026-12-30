"use client";

import { useState } from "react";
import Link from "next/link";

const examples = [
  { name: "Café", title: "Build a takeaway order", items: ["Masala chai", "Paneer roll", "Cold coffee"], prices: [50, 140, 110] },
  { name: "Clinic", title: "Choose a time to see the doctor", items: ["Mon · 10 am", "Mon · 4 pm", "Tue · 11 am"] },
  { name: "Real estate", title: "Find a home within budget", items: ["Up to ₹40 lakh", "Up to ₹60 lakh", "Up to ₹80 lakh"] },
  { name: "Coaching", title: "Find a batch that fits your day", items: ["Morning", "Evening", "Weekend"] },
  { name: "Clothing", title: "Choose a size for the linen shirt", items: ["Small", "Medium", "Large"] },
];
const homes = ["Studio · ₹32 lakh", "2 bedrooms · ₹55 lakh", "3 bedrooms · ₹75 lakh"];
const batches = ["Maths · Mon–Fri, 7 am", "Physics · Tue & Thu, 6 pm", "English · Sat, 11 am"];
const button = "cursor-pointer rounded-md border border-border-strong px-4 py-2.5 text-sm hover:border-accent aria-pressed:bg-navy aria-pressed:text-white";

export function BusinessDemos() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(0);
  const [cart, setCart] = useState<number[]>([]);
  const example = examples[index];
  const item = example.items[choice];
  const total = cart.reduce((sum, i) => sum + (example.prices?.[i] ?? 0), 0);

  return (
    <div id="demos" className="mt-12 scroll-mt-28 border-t border-border pt-8 text-ink">
      <h3 className="font-display text-2xl font-medium">Try a small business demo</h3>
      <p className="mt-2 text-sm text-ink-secondary">Interactive examples with sample data. No bookings, orders or payments are sent.</p>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Business type">
        {examples.map(({ name }, i) => (
          <button key={name} type="button" className={button} aria-pressed={index === i}
            onClick={() => { setIndex(i); setChoice(0); setCart([]); }}>
            {name}
          </button>
        ))}
      </div>
      <div className="mt-5 rounded-md border border-border bg-canvas p-5 sm:p-7">
        <p className="font-display text-xl">{example.title}</p>
        <div className="my-4 flex flex-wrap gap-2">
          {example.items.map((label, i) => (
            <button key={label} type="button" className={button}
              aria-pressed={example.prices ? undefined : choice === i}
              onClick={() => example.prices ? setCart([...cart, i]) : setChoice(i)}>
              {example.prices ? `+ ${label} · ₹${example.prices[i]}` : label}
            </button>
          ))}
        </div>
        <p role="status" className="text-sm leading-6 text-ink-secondary">
          {example.prices && (cart.length
            ? example.items.map((name, i) => {
                const qty = cart.filter(id => id === i).length;
                return qty ? `${qty} × ${name}` : "";
              }).filter(Boolean).join(", ") + ` · Total ₹${total}`
            : "Add a menu item to see your total.")}
          {index === 1 && `Selected visit · ${item} · 30 minutes`}
          {index === 2 && homes.slice(0, choice + 1).join("  /  ")}
          {index === 3 && batches[choice]}
          {index === 4 && `${item} · Chest ${38 + choice * 2} inches · ${choice === 2 ? "Sold out" : "In stock · ₹899"}`}
        </p>
        {cart.length > 0 && <button type="button" className="mt-3 cursor-pointer text-sm underline" onClick={() => setCart([])}>Clear order</button>}
      </div>
      <Link href="/contact" className="mt-5 inline-block text-sm font-medium text-accent">Discuss a similar website →</Link>
    </div>
  );
}
