import React, { useState } from "react";
import { motion } from "framer-motion";
import { HelpCircle, Search, BookOpen, MessageCircle, Phone, Mail, ChevronDown, ChevronUp, Heart, Brain, Sparkles } from "lucide-react";

export default function Help() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedFaq, setExpandedFaq] = useState(null);

  const faqs = [
    {
      question: "How does mood tracking work?",
      answer: "Mood tracking allows you to log your emotional state throughout the day. Simply select your mood level (1-10), sleepiness level, and time of day. This data helps identify patterns and provides personalized recommendations.",
      icon: Heart
    },
    {
      question: "Is my data private and secure?",
      answer: "Yes, absolutely. All your data is encrypted and stored securely. We never share your personal information with third parties without your explicit consent. You can export or delete your data at any time.",
      icon: Shield
    },
    {
      question: "How accurate are the recommendations?",
      answer: "Our recommendations are based on your mood patterns and proven wellness content. While not a substitute for professional medical advice, they can help improve your emotional well-being through curated content.",
      icon: Sparkles
    },
    {
      question: "Can I use this app for therapy?",
      answer: "Sway AI Therapy is a wellness companion, not a replacement for professional therapy. If you're dealing with serious mental health issues, please consult a qualified healthcare professional.",
      icon: Brain
    },
    {
      question: "How often should I track my mood?",
      answer: "We recommend tracking your mood 2-3 times per day (morning, noon, evening) for the best insights. Consistency is key to understanding your emotional patterns.",
      icon: Heart
    }
  ];

  const guides = [
    {
      title: "Getting Started",
      description: "Learn the basics of mood tracking and AI chat",
      icon: BookOpen,
      steps: [
        "Create your account and complete profile",
        "Start with your first mood entry",
        "Try the AI chat for support",
        "Explore your insights and recommendations"
      ]
    },
    {
      title: "Understanding Your Data",
      description: "Make sense of your mood patterns and trends",
      icon: Brain,
      steps: [
        "View your mood graph over time",
        "Identify patterns in your emotional state",
        "Learn about sleepiness-mood correlations",
        "Use insights to improve daily routine"
      ]
    },
    {
      title: "Using AI Chat Effectively",
      description: "Get the most out of your AI therapy companion",
      icon: MessageCircle,
      steps: [
        "Be honest about your feelings",
        "Ask specific questions",
        "Use it for daily check-ins",
        "Remember it's a supportive tool, not medical advice"
      ]
    }
  ];

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen gradient-bg">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Header */}
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Help Center</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Everything you need to know about Sway AI Therapy and how to make the most of your wellness journey
            </p>
          </div>

          {/* Search */}
          <div className="max-w-2xl mx-auto">
            <div className="glass-morphism rounded-xl p-2 flex items-center gap-3">
              <Search className="w-5 h-5 text-white/60" />
              <input
                type="text"
                placeholder="Search for help..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent text-white placeholder-white/60 focus:outline-none"
              />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              whileHover={{ y: -5 }}
              className="glass-morphism rounded-xl p-6 text-center"
            >
              <MessageCircle className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Live Chat Support</h3>
              <p className="text-white/60 text-sm mb-4">Chat with our support team</p>
              <button className="px-4 py-2 bg-blue-500/20 border border-blue-500/40 rounded-lg text-blue-300 hover:bg-blue-500/30 transition-all">
                Start Chat
              </button>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="glass-morphism rounded-xl p-6 text-center"
            >
              <Mail className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Email Support</h3>
              <p className="text-white/60 text-sm mb-4">Get help via email</p>
              <button className="px-4 py-2 bg-green-500/20 border border-green-500/40 rounded-lg text-green-300 hover:bg-green-500/30 transition-all">
                Send Email
              </button>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="glass-morphism rounded-xl p-6 text-center"
            >
              <Phone className="w-12 h-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Emergency Help</h3>
              <p className="text-white/60 text-sm mb-4">Crisis support available</p>
              <button className="px-4 py-2 bg-purple-500/20 border border-purple-500/40 rounded-lg text-purple-300 hover:bg-purple-500/30 transition-all">
                Get Help Now
              </button>
            </motion.div>
          </div>

          {/* Guides */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">User Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {guides.map((guide, index) => {
                const Icon = guide.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-morphism rounded-xl p-6"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 therapeutic-gradient rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold text-white">{guide.title}</h3>
                    </div>
                    <p className="text-white/60 text-sm mb-4">{guide.description}</p>
                    <ol className="space-y-2">
                      {guide.steps.map((step, stepIndex) => (
                        <li key={stepIndex} className="flex items-start gap-2">
                          <span className="w-5 h-5 bg-white/10 rounded-full flex items-center justify-center text-xs text-white/60 flex-shrink-0 mt-0.5">
                            {stepIndex + 1}
                          </span>
                          <span className="text-white/80 text-sm">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* FAQs */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {filteredFaqs.map((faq, index) => {
                const Icon = faq.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-morphism rounded-xl overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full p-4 flex items-center justify-between text-left hover:bg-white/5 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 therapeutic-gradient rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
                      </div>
                      {expandedFaq === index ? (
                        <ChevronUp className="w-5 h-5 text-white/60" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-white/60" />
                      )}
                    </button>
                    {expandedFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        className="px-4 pb-4"
                      >
                        <p className="text-white/80 pl-11">{faq.answer}</p>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Contact Info */}
          <div className="glass-morphism rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Still Need Help?</h2>
            <p className="text-white/80 mb-6">
              Our support team is here to help you 24/7
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-white/60 text-sm mb-1">Email</p>
                <p className="text-white">support@swayai.com</p>
              </div>
              <div>
                <p className="text-white/60 text-sm mb-1">Phone</p>
                <p className="text-white">1-800-SWAY-AI</p>
              </div>
              <div>
                <p className="text-white/60 text-sm mb-1">Hours</p>
                <p className="text-white">24/7 Support</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
