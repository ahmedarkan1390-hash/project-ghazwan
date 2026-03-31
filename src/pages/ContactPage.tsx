import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, User, MessageSquare } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setForm({ name: "", email: "", message: "" });
      toast({ title: "Message sent!", description: "We'll get back to you soon." });
    }, 1000);
  };

  return (
    <Layout>
      <section className="relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full gradient-bg opacity-[0.05] blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-lg mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-center">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground text-center mb-12">
              Have a question or feedback? We'd love to hear from you.
            </p>

            <form onSubmit={handleSubmit} className="glass rounded-xl p-6 space-y-5">
              {[
                { key: "name" as const, label: "Name", icon: User, type: "text", placeholder: "Your name" },
                { key: "email" as const, label: "Email", icon: Mail, type: "email", placeholder: "you@example.com" },
              ].map((field) => (
                <div key={field.key}>
                  <label className="text-sm font-medium text-foreground mb-1.5 flex items-center gap-1.5">
                    <field.icon size={14} className="text-muted-foreground" />
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    value={form[field.key]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    placeholder={field.placeholder}
                    required
                    maxLength={field.key === "name" ? 100 : 255}
                    className="w-full bg-muted rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 border border-border/50"
                  />
                </div>
              ))}
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 flex items-center gap-1.5">
                  <MessageSquare size={14} className="text-muted-foreground" />
                  Message
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Your message..."
                  required
                  maxLength={1000}
                  rows={4}
                  className="w-full bg-muted rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 border border-border/50 resize-none"
                />
              </div>
              <Button
                type="submit"
                disabled={sending}
                className="w-full gradient-bg text-primary-foreground font-semibold hover:opacity-90"
              >
                {sending ? "Sending..." : "Send Message"}
                <Send size={16} className="ml-2" />
              </Button>
            </form>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
