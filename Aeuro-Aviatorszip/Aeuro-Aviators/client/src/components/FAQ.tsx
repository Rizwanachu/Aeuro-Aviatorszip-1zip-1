import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Pre-Flight Checklist</h2>
          <p className="text-muted-foreground">Common questions about training in Europe.</p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          <AccordionItem value="item-1" className="border border-border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-lg font-medium hover:no-underline hover:text-primary">Do I need a visa to study?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              Yes, non-EU citizens typically need a student visa. Schools usually assist with the necessary documentation once you are accepted into a program.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2" className="border border-border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-lg font-medium hover:no-underline hover:text-primary">What is the EASA license?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              EASA (European Union Aviation Safety Agency) licenses are recognized globally and are required to fly for European airlines. They are considered the "gold standard" in aviation training.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3" className="border border-border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-lg font-medium hover:no-underline hover:text-primary">How long does the training take?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              An integrated ATPL course typically takes 14 to 18 months. Modular courses allow you to train at your own pace but may take longer.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4" className="border border-border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-lg font-medium hover:no-underline hover:text-primary">Is accommodation provided?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              Most flight academies offer on-campus housing or have partnerships with local accommodation providers for international students.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
