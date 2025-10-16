import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Card, CardContent } from "../components/ui/card";
import { Sparkles, Zap, TrendingUp, ArrowRight, Cpu, Network, Brain } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "../LanguageContext";
import LanguageSwitcher from "../LanguageSwitcher";

export default function Home() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    business_challenge: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send to webhook
      const webhookUrl = import.meta.env.VITE_WEBHOOK_URL;
      if (webhookUrl) {
        await fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            "First name": formData.first_name,
            "Last name": formData.last_name,
            "Email address": formData.email,
            "Prompt": formData.business_challenge
          })
        });
      }

      // Navigate to confirmation page
      navigate("/confirmation");
    } catch (error) {
      console.error("Error submitting form:", error);
      // Still navigate to confirmation page even if webhook fails
      navigate("/confirmation");
    }

    setIsSubmitting(false);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 relative overflow-hidden">
      {/* Technical Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Animated Technical Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Circuit Nodes */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              x: [
                Math.random() * window.innerWidth,
                Math.random() * window.innerWidth,
                Math.random() * window.innerWidth,
              ],
              y: [
                Math.random() * window.innerHeight,
                Math.random() * window.innerHeight,
                Math.random() * window.innerHeight,
              ],
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}

        {/* Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gradient-to-tr from-purple-500/20 to-cyan-500/20 rounded-full blur-3xl"
        />

        {/* Diagonal Lines */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`line-${i}`}
            className="absolute h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"
            style={{
              width: '150%',
              top: `${20 + i * 20}%`,
              left: '-25%',
              transform: 'rotate(-15deg)',
            }}
            animate={{
              x: ['-100%', '100%'],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: i * 1.5,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Header Navigation */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="container mx-auto px-6 py-6"
        >
          <div className="flex items-center justify-between">
            <a
              href="https://wiseworx.net"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 group transition-transform hover:scale-105"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/50 group-hover:shadow-cyan-500/70 transition-shadow">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">{t('companyName')}</span>
            </a>
            <LanguageSwitcher />
          </div>
        </motion.header>

        {/* Hero Section */}
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="container mx-auto px-6 py-12 md:py-20 text-center"
        >
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-4xl mx-auto"
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-cyan-500/10 backdrop-blur-sm px-4 py-2 rounded-full border border-cyan-400/30 mb-6"
              animate={{
                boxShadow: [
                  "0 0 20px rgba(6, 182, 212, 0.2)",
                  "0 0 30px rgba(6, 182, 212, 0.4)",
                  "0 0 20px rgba(6, 182, 212, 0.2)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium text-cyan-300">{t('badge')}</span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              {t('heroTitle1')}
              <motion.span
                className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 5, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              >
                {t('heroTitle2')}
              </motion.span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-200 mb-8 font-light">
              {t('heroSubtitle')}
            </p>

            {/* Trust Indicators with AI Icons */}
            <div className="flex flex-wrap justify-center gap-8 mb-16">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="flex items-center gap-2 bg-cyan-500/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-cyan-400/20"
              >
                <TrendingUp className="w-5 h-5 text-cyan-400" />
                <span className="text-sm text-cyan-200">{t('provenResults')}</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="flex items-center gap-2 bg-blue-500/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-blue-400/20"
              >
                <Brain className="w-5 h-5 text-blue-400" />
                <span className="text-sm text-blue-200">{t('customSolutions')}</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="flex items-center gap-2 bg-purple-500/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-purple-400/20"
              >
                <Cpu className="w-5 h-5 text-purple-400" />
                <span className="text-sm text-purple-200">{t('fastImplementation')}</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.section>

        {/* Form Section */}
        <motion.section
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="container mx-auto px-6 pb-20"
          style={{ perspective: "1000px" }}
        >
          <motion.div
            className="max-w-2xl mx-auto"
            whileHover={{ rotateX: 2, rotateY: 2 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <Card className="shadow-2xl border border-cyan-500/20 bg-slate-900/80 backdrop-blur-xl relative overflow-hidden">
              {/* 3D Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 opacity-50" />
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-lg blur opacity-20" />

              {/* Animated Corner Accents */}
              <motion.div
                className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-cyan-500/30 to-transparent"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
              />
              <motion.div
                className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-purple-500/30 to-transparent"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                style={{ clipPath: "polygon(100% 100%, 0 100%, 100% 0)" }}
              />

              <CardContent className="p-8 md:p-12 relative z-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <motion.div
                      className="space-y-2"
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Label htmlFor="first_name" className="text-cyan-300 font-medium">
                        {t('firstName')}
                      </Label>
                      <Input
                        id="first_name"
                        type="text"
                        required
                        value={formData.first_name}
                        onChange={(e) => handleInputChange("first_name", e.target.value)}
                        placeholder={t('firstNamePlaceholder')}
                        className="h-12 bg-slate-800/50 border-cyan-500/30 text-white placeholder:text-gray-400 focus:border-cyan-400 focus:ring-cyan-400/30 focus:bg-slate-800/70 transition-all"
                      />
                    </motion.div>

                    <motion.div
                      className="space-y-2"
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Label htmlFor="last_name" className="text-cyan-300 font-medium">
                        {t('lastName')}
                      </Label>
                      <Input
                        id="last_name"
                        type="text"
                        required
                        value={formData.last_name}
                        onChange={(e) => handleInputChange("last_name", e.target.value)}
                        placeholder={t('lastNamePlaceholder')}
                        className="h-12 bg-slate-800/50 border-cyan-500/30 text-white placeholder:text-gray-400 focus:border-cyan-400 focus:ring-cyan-400/30 focus:bg-slate-800/70 transition-all"
                      />
                    </motion.div>
                  </div>

                  <motion.div
                    className="space-y-2"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Label htmlFor="email" className="text-cyan-300 font-medium">
                      {t('emailAddress')}
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder={t('emailPlaceholder')}
                      className="h-12 bg-slate-800/50 border-cyan-500/30 text-white placeholder:text-gray-400 focus:border-cyan-400 focus:ring-cyan-400/30 focus:bg-slate-800/70 transition-all"
                    />
                  </motion.div>

                  <motion.div
                    className="space-y-2"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Label htmlFor="business_challenge" className="text-cyan-300 font-medium">
                      {t('businessChallenge')}
                    </Label>
                    <Textarea
                      id="business_challenge"
                      required
                      value={formData.business_challenge}
                      onChange={(e) => handleInputChange("business_challenge", e.target.value)}
                      placeholder={t('businessChallengePlaceholder')}
                      className="min-h-32 bg-slate-800/50 border-cyan-500/30 text-white placeholder:text-gray-400 focus:border-cyan-400 focus:ring-cyan-400/30 focus:bg-slate-800/70 resize-none transition-all"
                    />
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 hover:from-cyan-600 hover:via-blue-600 hover:to-purple-600 text-white shadow-lg shadow-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/60 transition-all duration-300 border border-cyan-400/30 relative overflow-hidden group"
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-purple-400/20"
                        animate={{
                          x: ['-100%', '100%'],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                      {isSubmitting ? (
                        <span className="flex items-center gap-2 relative z-10">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          >
                            <Sparkles className="w-5 h-5" />
                          </motion.div>
                          {t('processing')}
                        </span>
                      ) : (
                        <span className="flex items-center gap-2 relative z-10">
                          {t('submitButton')}
                          <motion.div
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1, repeat: Infinity }}
                          >
                            <ArrowRight className="w-5 h-5" />
                          </motion.div>
                        </span>
                      )}
                    </Button>
                  </motion.div>

                  <p className="text-center text-sm text-blue-300/70 mt-4">
                    {t('formFooter')}
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </motion.section>

        {/* Footer */}
        <footer className="container mx-auto px-6 py-8 text-center border-t border-cyan-500/20">
          <a
            href="https://wiseworx.net"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-300/70 hover:text-cyan-400 transition-colors inline-flex items-center gap-2 group"
          >
            <span>{t('footer')}</span>
            <motion.span
              className="opacity-0 group-hover:opacity-100 transition-opacity"
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              →
            </motion.span>
          </a>
        </footer>
      </div>
    </div>
  );
}