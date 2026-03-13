import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Smartphone, Phone, ShieldCheck, Zap, Globe, FileStack, UserCircle } from 'lucide-react';
import IMEIChecker from '@/components/checker/IMEIChecker';
import MNPChecker from '@/components/checker/MNPChecker';
import BulkIMEIChecker from '@/components/checker/BulkIMEIChecker';
import EthicalAd from '@/components/ads/EthicalAd';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  const currentYear = new Date().getFullYear();

  return (
    <main className="min-h-screen bg-background dark:bg-slate-950 flex flex-col">
      {/* Header */}
      <nav className="border-b border-slate-100 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
            IMEI Check India
          </div>
          <Link href="/dashboard">
            <Button variant="ghost" className="rounded-full">
              <UserCircle className="w-5 h-5 mr-2" />
              Login / Dashboard
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden border-b border-gray-100 dark:border-slate-800 bg-gradient-to-b from-[#FF9933] via-[#FFFFFF] to-[#138808]">
        {/* Subtle texture overlay for premium feel */}
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 filter contrast-150 mix-blend-soft-light"></div>
        <div className="absolute inset-0 bg-white/30 dark:bg-black/10 backdrop-blur-[1px]"></div>

        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-white/50 text-indigo-900 text-sm font-bold mb-4 shadow-sm backdrop-blur-md">
              <ShieldCheck className="w-4 h-4 text-[#FF9933]" />
              Trusted by 2 Lakh+ Indians
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 drop-shadow-sm">
              Indian <span className="text-indigo-700">IMEI & MNP</span> Checker
            </h1>
            <p className="text-lg md:text-xl text-slate-800 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
              Verify your mobile device authenticity, check blacklist status, and find operator details instantly. Built for the Indian by The Indian.
            </p>
          </div>
        </div>

        {/* Decorative Indian Pattern Elements (Subtle) */}
        <div className="absolute top-1/2 left-10 -translate-y-1/2 w-32 h-32 bg-white/40 rounded-full blur-2xl -z-10 mix-blend-overlay" />
        <div className="absolute top-1/2 right-10 -translate-y-1/2 w-32 h-32 bg-white/40 rounded-full blur-2xl -z-10 mix-blend-overlay" />
      </div>

      <div className="container mx-auto px-4 py-12 flex-1">
        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="imei" className="space-y-8">
            <TabsList className="grid w-full grid-cols-3 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-2xl h-14">
              <TabsTrigger
                value="imei"
                className="rounded-xl text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm h-full"
              >
                <Smartphone className="w-5 h-5 mr-2 md:mr-2" />
                <span className="hidden md:inline">IMEI Check</span>
                <span className="md:hidden">IMEI</span>
              </TabsTrigger>
              <TabsTrigger
                value="bulk"
                className="rounded-xl text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-purple-600 data-[state=active]:shadow-sm h-full"
              >
                <FileStack className="w-5 h-5 mr-2 md:mr-2" />
                <span className="hidden md:inline">Bulk Tools</span>
                <span className="md:hidden">Bulk</span>
              </TabsTrigger>
              <TabsTrigger
                value="mnp"
                className="rounded-xl text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-green-600 data-[state=active]:shadow-sm h-full"
              >
                <Phone className="w-5 h-5 mr-2 md:mr-2" />
                <span className="hidden md:inline">MNP Check</span>
                <span className="md:hidden">MNP</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="imei" className="outline-none animate-in fade-in zoom-in-95 duration-300">
              <div className="space-y-8">
                <IMEIChecker />
                <EthicalAd category="device" type="banner" />
              </div>
            </TabsContent>

            <TabsContent value="bulk" className="outline-none animate-in fade-in zoom-in-95 duration-300">
              <div className="space-y-8">
                <BulkIMEIChecker />
                <EthicalAd category="business" type="banner" />
              </div>
            </TabsContent>

            <TabsContent value="mnp" className="outline-none animate-in fade-in zoom-in-95 duration-300">
              <div className="space-y-8">
                <MNPChecker />
                <EthicalAd category="affiliate" type="banner" />
              </div>
            </TabsContent>
          </Tabs>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mt-20">
            <FeatureCard
              icon={<Zap className="w-6 h-6 text-yellow-500" />}
              title="Instant Analysis"
              description="Get detailed device specifications and network compatibility in milliseconds."
            />
            <FeatureCard
              icon={<ShieldCheck className="w-6 h-6 text-green-500" />}
              title="Blacklist Check"
              description="Verify if a used phone is reported lost or stolen before you buy."
            />
            <FeatureCard
              icon={<Globe className="w-6 h-6 text-blue-500" />}
              title="Indian Carriers"
              description="Specifically designed for Airtel, Jio, Vi, and BSNL network compatibility."
            />
          </div>
        </div>
      </div>

      <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 py-12 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-500 dark:text-slate-400 mb-4">
            © {currentYear} IMEI Checker India. Unofficial Tool.
          </p>
          <div className="flex justify-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Link href="/privacy" className="hover:text-indigo-600">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-indigo-600">Terms of Service</Link>
            <a href="#" className="hover:text-indigo-600">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow">
      <div className="mb-4 bg-slate-50 dark:bg-slate-800 w-12 h-12 rounded-xl flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
        {description}
      </p>
    </div>
  )
}
