import { motion } from "framer-motion";
import { MapPin, Star, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Using placeholder images for schools, but in a real app these would be specific images
const schools = [
  {
    name: "Iberian Wings Academy",
    location: "Madrid, Spain",
    rating: 4.9,
    price: "€65,000",
    image: "https://images.unsplash.com/photo-1559066654-3c7b74845736?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Nordic Aviation Center",
    location: "Oslo, Norway",
    rating: 4.8,
    price: "€72,000",
    image: "https://images.unsplash.com/photo-1519434550663-14e58ee63176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Aegean Flight School",
    location: "Athens, Greece",
    rating: 4.7,
    price: "€58,000",
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

export default function SchoolGrid() {
  return (
    <section id="schools" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-foreground">Top Flight Academies</h2>
            <p className="text-muted-foreground text-lg max-w-xl">Hand-picked schools with the highest placement rates.</p>
          </div>
          <Button variant="ghost" className="hidden md:flex group text-primary">
            View all schools <ArrowUpRight className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {schools.map((school, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group bg-card rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={school.image} 
                  alt={school.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 text-sm font-bold text-foreground shadow-sm">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  {school.rating}
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold font-heading mb-2">{school.name}</h3>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <MapPin className="w-4 h-4 mr-1" />
                      {school.location}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
                  <div>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Full Course</span>
                    <div className="text-lg font-bold text-primary">{school.price}</div>
                  </div>
                  <Button size="sm" className="rounded-full px-6">Details</Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Button variant="ghost" className="text-primary">View all schools</Button>
        </div>
      </div>
    </section>
  );
}
