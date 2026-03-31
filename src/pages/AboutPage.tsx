import { motion } from "framer-motion";
import { GraduationCap, Target, Users, Heart } from "lucide-react";
import Layout from "@/components/Layout";

const AboutPage = () => (
  <Layout>
    <section className="relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full gradient-bg opacity-[0.05] blur-3xl pointer-events-none" />
      <div className="container mx-auto px-4 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-center">
            About <span className="gradient-text">CodeAI</span>
          </h1>
          <p className="text-lg text-muted-foreground text-center mb-16">
            Built by students, for students.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 mb-16">
            {[
              { icon: Target, title: "Our Mission", desc: "To make programming accessible to everyone by providing instant, AI-powered help that explains concepts simply and clearly." },
              { icon: GraduationCap, title: "For Students", desc: "Designed specifically for first-year IT students and beginner programmers who are starting their coding journey." },
              { icon: Users, title: "Community", desc: "We believe that learning to code should be collaborative, fun, and free from the frustration of unanswered questions." },
              { icon: Heart, title: "Open Learning", desc: "This project is part of a university initiative to explore how AI can enhance the learning experience for programming students." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-6"
              >
                <div className="w-11 h-11 rounded-xl gradient-bg flex items-center justify-center mb-4">
                  <item.icon size={20} className="text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="glass rounded-xl p-8 text-center">
            <h2 className="text-xl font-bold text-foreground mb-3">How It Works</h2>
            <div className="grid sm:grid-cols-3 gap-6 mt-6">
              {[
                { step: "1", title: "Ask", desc: "Type your coding question or paste code" },
                { step: "2", title: "Analyze", desc: "AI processes and understands your query" },
                { step: "3", title: "Learn", desc: "Get clear explanations and working code" },
              ].map((s) => (
                <div key={s.step}>
                  <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center mx-auto mb-3 text-sm font-bold text-primary-foreground">
                    {s.step}
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">{s.title}</h4>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default AboutPage;
