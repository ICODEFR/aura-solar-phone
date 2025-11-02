import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Battery, Leaf, Sun, Zap, Globe, Shield } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Home() {
  const [email, setEmail] = useState("");

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("You're on the waitlist! We'll be in touch soon.");
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md z-50 border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Sun className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold">AURA</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm hover:text-primary transition-colors">Features</a>
            <a href="#specs" className="text-sm hover:text-primary transition-colors">Specs</a>
            <a href="#sustainability" className="text-sm hover:text-primary transition-colors">Sustainability</a>
            <Button size="sm" onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })}>
              Join Waitlist
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-accent/20 text-accent-foreground rounded-full text-sm font-medium">
                World's First Solar-Powered Smartphone
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                Power Your Life with
                <span className="text-primary block">Sunlight</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Introducing Aura — the revolutionary smartphone that charges itself from the sun. 
                Never worry about running out of battery again.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg px-8" onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })}>
                  Pre-Order Now
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Watch Video
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-primary">2.5W</div>
                  <div className="text-sm text-muted-foreground">Solar Power</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">10%/hr</div>
                  <div className="text-sm text-muted-foreground">Charge Rate</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Eco-Friendly</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 blur-3xl"></div>
              <img 
                src="/aura_phone_front.png" 
                alt="Aura Solar Phone Front" 
                className="relative z-10 w-full max-w-md mx-auto drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-card">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Powered by Innovation</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Cutting-edge solar technology meets flagship smartphone performance
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-primary transition-all duration-300">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Sun className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Perovskite Solar Cells</h3>
                <p className="text-muted-foreground">
                  Advanced perovskite technology integrated seamlessly into the back panel, 
                  achieving over 25% conversion efficiency.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all duration-300">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Ambient Light Charging</h3>
                <p className="text-muted-foreground">
                  Charges from both direct sunlight and indoor lighting. AI-powered system 
                  optimizes charging based on available light conditions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all duration-300">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Battery className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">5000mAh Battery</h3>
                <p className="text-muted-foreground">
                  Massive battery capacity combined with solar charging means you can go days 
                  without traditional charging.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all duration-300">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Leaf className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Sustainable Materials</h3>
                <p className="text-muted-foreground">
                  Built with recycled aluminum frame and eco-friendly polymer back. 
                  Every component chosen for minimal environmental impact.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all duration-300">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Premium Durability</h3>
                <p className="text-muted-foreground">
                  Gorilla Glass Victus 3 protection with IP68 water and dust resistance. 
                  Built to withstand the elements.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all duration-300">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Flagship Performance</h3>
                <p className="text-muted-foreground">
                  Latest generation processor, 12GB RAM, and professional triple-camera system. 
                  No compromises on performance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img 
                src="/aura_phone_back.png" 
                alt="Aura Solar Phone Back" 
                className="w-full max-w-md mx-auto drop-shadow-2xl"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold">
                Elegance Meets
                <span className="text-primary block">Sustainability</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                The solar panel is seamlessly integrated into the back of the device with a 
                subtle geometric pattern that's both beautiful and functional. Available in 
                earth-toned colors that reflect our commitment to the planet.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Sun className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">Integrated Solar Array</div>
                    <div className="text-sm text-muted-foreground">Covers 70% of back surface for maximum energy capture</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Leaf className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">Recycled Materials</div>
                    <div className="text-sm text-muted-foreground">Made from 60% recycled aluminum and polymers</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Shield className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">Premium Protection</div>
                    <div className="text-sm text-muted-foreground">Triple-lens camera with professional-grade optics</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specs */}
      <section id="specs" className="py-20 bg-card">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical Specifications</h2>
            <p className="text-xl text-muted-foreground">
              Flagship performance with revolutionary solar technology
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3 text-primary">Solar Technology</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Solar Panel Type</span>
                      <span className="font-medium">Perovskite</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Power Output</span>
                      <span className="font-medium">2.5W (sunlight)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Efficiency</span>
                      <span className="font-medium">&gt;25%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Charge Rate</span>
                      <span className="font-medium">~10% per hour</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-3 text-primary">Display</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Size</span>
                      <span className="font-medium">6.7" OLED</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Refresh Rate</span>
                      <span className="font-medium">120Hz</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Protection</span>
                      <span className="font-medium">Gorilla Glass Victus 3</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-3 text-primary">Camera</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Main</span>
                      <span className="font-medium">50MP wide</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Ultra-wide</span>
                      <span className="font-medium">50MP</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Telephoto</span>
                      <span className="font-medium">12MP 5x optical</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Front</span>
                      <span className="font-medium">32MP</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-3 text-primary">Performance</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Processor</span>
                      <span className="font-medium">Snapdragon 8 Gen 4</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">RAM</span>
                      <span className="font-medium">12GB / 16GB</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Storage</span>
                      <span className="font-medium">256GB / 512GB / 1TB</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-3 text-primary">Battery & Charging</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Capacity</span>
                      <span className="font-medium">5000mAh</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Wired Charging</span>
                      <span className="font-medium">65W</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Wireless Charging</span>
                      <span className="font-medium">25W</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Solar Charging</span>
                      <span className="font-medium">2.5W</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-3 text-primary">Connectivity</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Network</span>
                      <span className="font-medium">5G</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Wi-Fi</span>
                      <span className="font-medium">Wi-Fi 7</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Bluetooth</span>
                      <span className="font-medium">5.4</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Durability</span>
                      <span className="font-medium">IP68</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section id="sustainability" className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold">
                Built for a
                <span className="text-primary block">Sustainable Future</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Aura represents more than just innovation in mobile technology. It's our commitment 
                to creating products that respect our planet and empower a sustainable lifestyle.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Leaf className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Reduced Carbon Footprint</h4>
                    <p className="text-sm text-muted-foreground">
                      Solar charging reduces reliance on grid electricity, cutting CO2 emissions by an estimated 
                      30% over the device lifetime.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Globe className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Circular Economy</h4>
                    <p className="text-sm text-muted-foreground">
                      60% recycled materials in construction. Full device recyclability program to ensure 
                      materials return to the supply chain.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sun className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Energy Independence</h4>
                    <p className="text-sm text-muted-foreground">
                      Perfect for off-grid adventures and areas with limited electricity access. 
                      Empowering users worldwide with reliable, renewable power.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/aura_phone_lifestyle.png" 
                alt="Aura in nature" 
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-card">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Choose Your Aura</h2>
            <p className="text-xl text-muted-foreground">
              Premium technology at a price that reflects true innovation
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 hover:border-primary transition-all duration-300">
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-bold">Aura</h3>
                  <div className="text-4xl font-bold text-primary">$1,299</div>
                  <div className="text-sm text-muted-foreground">256GB Storage</div>
                  <ul className="space-y-2 text-sm text-left py-4">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      12GB RAM
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      Solar Charging
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      Triple Camera
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      5000mAh Battery
                    </li>
                  </ul>
                  <Button className="w-full" onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })}>
                    Pre-Order
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary shadow-xl scale-105">
              <CardContent className="pt-6">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                </div>
                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-bold">Aura Pro</h3>
                  <div className="text-4xl font-bold text-primary">$1,499</div>
                  <div className="text-sm text-muted-foreground">512GB Storage</div>
                  <ul className="space-y-2 text-sm text-left py-4">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      16GB RAM
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      Solar Charging
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      Triple Camera
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      5000mAh Battery
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      Premium Case
                    </li>
                  </ul>
                  <Button className="w-full" onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })}>
                    Pre-Order
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all duration-300">
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-bold">Aura Elite</h3>
                  <div className="text-4xl font-bold text-primary">$1,699</div>
                  <div className="text-sm text-muted-foreground">1TB Storage</div>
                  <ul className="space-y-2 text-sm text-left py-4">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      16GB RAM
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      Solar Charging
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      Triple Camera
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      5000mAh Battery
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      Premium Bundle
                    </li>
                  </ul>
                  <Button className="w-full" onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })}>
                    Pre-Order
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section id="waitlist" className="py-20">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Be Among the First
              </h2>
              <p className="text-xl text-muted-foreground">
                Join the waitlist to get exclusive early access and special launch pricing
              </p>
            </div>
            <form onSubmit={handleWaitlist} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1"
              />
              <Button type="submit" size="lg" className="sm:w-auto">
                Join Waitlist
              </Button>
            </form>
            <p className="text-sm text-muted-foreground">
              Expected delivery: Q2 2026. Limited quantities available.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-card border-t border-border">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Sun className="w-6 h-6 text-primary" />
                <span className="text-xl font-bold">AURA</span>
              </div>
              <p className="text-sm text-muted-foreground">
                The world's first commercially viable solar-powered smartphone.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#specs" className="hover:text-primary transition-colors">Specifications</a></li>
                <li><a href="#sustainability" className="hover:text-primary transition-colors">Sustainability</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Warranty</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Aura. All rights reserved. Powered by renewable energy.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
