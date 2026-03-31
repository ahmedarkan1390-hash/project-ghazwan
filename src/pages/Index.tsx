import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MessageSquare, Sparkles, Code, Zap } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";

const demoChatMessages = [
  { role: "user" as const, text: "How do I reverse a string in Python?" },
  { role: "ai" as const, text: 'You can use slicing: reversed_str = my_string[::-1]' },
  { role: "user" as const, text: "What about JavaScript?" },
  { role: "ai" as const, text: 'Use split, reverse, join: str.split("").reverse().join("")' },
];

const Home = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full gradient-bg opacity-[0.07] blur-3xl animate-pulse-glow pointer-events-none" />

        <div className="container mx-auto px-4 py-24 md:py-36 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-6">
                <Sparkles size={14} />
                AI-Powered Coding Help
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
                Ask Anything{" "}
                <span className="gradient-text">About Coding</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg">
                Your AI-powered coding assistant. Get instant answers, debug errors, understand code, and learn programming — all in one place.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" className="gradient-bg text-primary-foreground font-semibold glow-sm hover:opacity-90 transition-opacity">
                  <Link to="/chat">
                    Start Asking <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-border text-foreground hover:bg-secondary">
                  <Link to="/features">Explore Features</Link>
                </Button>
              </div>
            </motion.div>

            {/* Demo chat */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="glass rounded-2xl p-5 glow-lg">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border/50">
                  <MessageSquare size={16} className="text-primary" />
                  <span className="text-sm font-medium text-foreground">CodeAI Chat</span>
                  <div className="ml-auto flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-destructive/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  </div>
                </div>
                <div className="space-y-3">
                  {demoChatMessages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: msg.role === "user" ? 20 : -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.3 }}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`px-4 py-2.5 rounded-2xl text-sm max-w-[80%] ${
                          msg.role === "user"
                            ? "gradient-bg text-primary-foreground"
                            : "bg-secondary text-secondary-foreground"
                        }`}
                      >
                        <code className="font-mono text-xs">{msg.text}</code>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-4 flex gap-2">
                  <div className="flex-1 bg-muted rounded-xl px-4 py-2.5 text-sm text-muted-foreground">
                    Ask a coding question...
                  </div>
                  <div className="gradient-bg rounded-xl px-4 py-2.5 flex items-center">
                    <ArrowRight size={16} className="text-primary-foreground" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick features strip */}
      <section className="border-t border-border/50 bg-card/20">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Zap, title: "Instant Answers", desc: "Get coding solutions in seconds" },
              { icon: Code, title: "Multi-Language", desc: "Python, JS, Java, C++ and more" },
              { icon: Sparkles, title: "Beginner Friendly", desc: "Simple, clear explanations" },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-6 text-center group hover:glow-sm transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl gradient-bg mb-4">
                  <f.icon size={22} className="text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
