import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

const faqs = [
  {
    question: "Is LiteMeet really free?",
    answer:
      "Yes! LiteMeet is completely free for personal use. You can host unlimited meetings with up to 100 participants.",
  },
  {
    question: "Do I need to download software?",
    answer:
      "No. LiteMeet works entirely in your browser. Just click the link and join. No downloads required.",
  },
  {
    question: "Is it secure?",
    answer:
      "Absolutely. We use industry-standard encryption for all video and audio streams. Your data is safe with us.",
  },
  {
    question: "Can I record meetings?",
    answer:
      "Currently, recording is available in the Pro plan. The free version does not support cloud recording.",
  },
];

export const FAQ = () => {
  return (
    <section id="faq" className="py-28 bg-card/30">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Frequently Asked{" "}
            <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl">
            Everything you need to know about LiteMeet.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="glass border border-white/10 rounded-xl px-6 data-[state=open]:border-primary/30 transition-all"
            >
              <AccordionTrigger className="text-lg font-semibold hover:text-primary transition-colors py-5 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
