import { motion } from "framer-motion";
import { Zap, Globe, Bug, BookOpen, Code, MessageSquare, Lightbulb, Layers } from "lucide-react";
import Layout from "@/components/Layout";

const features = [
  { icon: Zap, title: "Instant Answers", desc: "Get immediate responses to any coding question. No waiting, no searching through docs." },
  { icon: Globe, title: "Multi-Language Support", desc: "Supports Python, JavaScript, Java, C++, and many more programming languages." },
  { icon: Bug, title: "Code Debugging", desc: "Paste your error messages and get step-by-step solutions to fix bugs quickly." },
  { icon: BookOpen, title: "Simple Explanations", desc: "Complex concepts explained in beginner-friendly language anyone can understand." },
  { icon: Code, title: "Code Examples", desc: "Generate working code examples for any concept in your preferred language." },
  { icon: MessageSquare, title: "Interactive Chat", desc: "Natural conversation flow — ask follow-up questions to deepen your understanding." },
  { icon: Lightbulb, title: "Learning Mode", desc: "Designed for beginners with progressive explanations and practical examples." },
  { icon: Layers, title: "Code Syntax Highlighting", desc: "Beautiful syntax highlighting makes code easy to read and understand." },
];

const FeaturesPage = () => (
  <Layout>
    <section className="relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full gradient-bg opacity-[0.05] blur-3xl pointer-events-none" />
      <div className="container mx-auto px-4 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Powerful <span className="gradient-text">Features</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Everything you need to learn coding faster and more effectively.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-6 group hover:glow-sm transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl gradient-bg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <f.icon size={20} className="text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default FeaturesPage;
