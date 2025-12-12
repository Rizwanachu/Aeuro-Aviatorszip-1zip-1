import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import studentImage from "@assets/generated_images/confident_student_pilot_near_plane.png";
import cockpitImage from "@assets/generated_images/modern_glass_cockpit_interior.png";

const stories = [
  {
    name: "Alex Chen",
    role: "First Officer, Lufthansa",
    quote: "Training in Europe gave me the discipline and technical skills I needed. The multi-cultural environment was a huge bonus.",
    image: studentImage
  },
  {
    name: "Sarah Johnson",
    role: "Captain, Ryanair",
    quote: "The EASA standards are rigorous, but they prepare you for anything. I landed my dream job within 2 months of graduating.",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Miguel Rodriguez",
    role: "Flight Instructor",
    quote: "The weather conditions in Northern Europe made me a better pilot. I feel confident flying anywhere now.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

export default function Testimonials() {
  return (
    <section id="stories" className="py-24 bg-slate-900 text-white relative overflow-hidden">
       {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${cockpitImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-900" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6">Captain's Log</h2>
          <p className="text-slate-400 text-lg">Hear from alumni who are now flying across the globe.</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {stories.map((story, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                  <div className="p-2">
                    <Card className="bg-white/5 border-white/10 backdrop-blur-sm text-white border-none">
                      <CardContent className="flex flex-col items-center p-8 text-center">
                        <div className="w-20 h-20 rounded-full overflow-hidden mb-6 border-2 border-primary">
                          <img src={story.image} alt={story.name} className="w-full h-full object-cover" />
                        </div>
                        <blockquote className="text-lg italic mb-6 text-slate-300">"{story.quote}"</blockquote>
                        <div>
                          <h4 className="font-bold text-xl">{story.name}</h4>
                          <p className="text-primary text-sm font-medium">{story.role}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white" />
            <CarouselNext className="bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
