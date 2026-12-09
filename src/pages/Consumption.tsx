import { Link } from "react-router-dom";

const peopleIAdmire = [
  { name: "Ivan Zhao", url: "https://ivanhzhao.notion.site/", description: "" },
  { name: "Anthony Bourdain", url: "https://www.youtube.com/watch?v=vPlPKlCzsrw", description: "" },
  { name: "Madeline Lawrence", url: "https://x.com/madelinelawren", description: "" },
  { name: "Andy Zingler", url: "https://www.instagram.com/andyzingler/", description: "" },
  { name: "Steph Ango", url: "https://stephango.com/", description: "" },
  { name: "Farza Majeed", url: "https://farza.com/", description: "" },
  { name: "Carl Pei", url: "https://x.com/getpeid", description: "" },
  { name: "Eileen Gu", url: "https://substack.com/home/post/p-208243267", description: "" },
  { name: "Erik Magnussen", url: "https://erikmagnussen.com/designs/", description: "" },
  { name: "Ms Karen", url: "https://fritzd.substack.com/p/a-message-to-mskaren", description: "" },
];

const readingAndListening = [
  { name: "NAP Log", url: "https://naplog.substack.com/", description: "" },
  { name: "Jannik Schilling", url: "https://www.jannikschilling.com/writing/", description: "" },
  { name: "Uncapped", url: "https://uncappedpod.com", description: "" },
  { name: "Lenny's Podcast", url: "https://www.lennysnewsletter.com/podcast", description: "" },
  { name: "Dialectic", url: "https://www.dialectic.fm/", description: "" },
];

const standOuts = [
  { name: "Steam, Steel, and Infinite minds by Ivan Zhao", url: "https://x.com/ivanhzhao/status/2003192654545539400?s=46", description: "" },
  { name: "The Great Dating Overthink by Maalvika", url: "https://maalvika.substack.com/p/the-great-dating-overthink", description: "" },
  { name: "I don't care about your AI agent by Timon Ruban", url: "https://bimon.dev/blog/i-dont-care-about-your-ai-agent", description: "" },
  { name: "Style is consistent constraint by Steph Ango", url: "https://stephango.com/style", description: "" },
  { name: "Europe's Perfectionism Addiction by Josef Chen", url: "https://josef.cn/blog/perfectionism", description: "" },
  { name: "The art of being unreachable by Alexis McElroy", url: "https://themuseandthemelody.substack.com/p/the-art-of-being-unreachable", description: "" },
  { name: "The epidemic of wasted talent by Alex McCann", url: "https://open.substack.com/pub/thestillwandering/p/the-epidemic-of-wasted-talent", description: "" },
  { name: "How to make something great by Ryo Lu", url: "https://ryolu.notion.site/how-to-make-something-great", description: "" },
  { name: "The end of the average user by Breno Frias", url: "https://www.linkedin.com/pulse/future-ui-end-average-user-breno-frias-k5rgc/", description: "" },
  { name: "Own Your Intelligence by Sonya Huang", url: "https://youtu.be/bMMv0bZzONg?si=ZTTPV7zdmM7sSq-x", description: "" },
  { name: "Your mind is programmable by Kashvi Parekh", url: "https://substack.com/home/post/p-208243267", description: "", singleLine: true },
];

const Section = ({ title, items }: { title: string; items: { name: string; url?: string; description: string; singleLine?: boolean }[] }) => (
  <div className="mt-10">
        <p className="text-xs text-muted-foreground mb-2">{title}</p>
    <div className="border-t border-border pt-3">
      <ul className="space-y-1">
        {items.map((item, index) => (
          <li key={index} className="flex items-baseline gap-2">
            <span className="text-xs leading-none relative top-[-1px]">•</span>
            <div>
              <span className={`font-medium leading-snug ${item.singleLine ? "whitespace-nowrap text-[min(0.75rem,calc((100vw_-_4rem)_/_32))]" : "text-xs"}`}>
                {item.url ? (
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                    {item.name}
                  </a>
                ) : (
                  item.name
                )}
              </span>
              {item.description && (
                <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const Consumption = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-md mx-auto px-6 py-12 md:py-20">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-xs underline underline-offset-4 hover:opacity-70 transition-opacity"
        >
          ← Back
        </Link>

        <Section title="People I admire" items={peopleIAdmire} />
        <Section title="Reading & listening" items={readingAndListening} />
        <Section title="Stand outs" items={standOuts} />
      </div>
    </div>
  );
};

export default Consumption;
