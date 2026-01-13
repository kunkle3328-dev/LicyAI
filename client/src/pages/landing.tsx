import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  Zap, 
  Lock, 
  Clock, 
  GitBranch, 
  Key,
  Bot,
  Code,
  Plug,
  Cpu,
  ArrowRight,
  Check,
  RefreshCw
} from 'lucide-react';
import { motion } from 'framer-motion';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-background noise">
      <div className="absolute inset-0 bg-glow pointer-events-none" />
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

      <section className="relative pt-32 pb-24 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div {...fadeIn} className="mb-6">
            <Badge variant="outline" className="gap-2 px-4 py-1.5 text-sm border-primary/30 bg-primary/5">
              <Zap className="h-3.5 w-3.5 text-primary" />
              Subscription-First Licensing
            </Badge>
          </motion.div>

          <motion.h1 
            {...fadeIn}
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight mb-6"
          >
            License AI.{' '}
            <span className="text-gradient">Enforce Access.</span>
            <br />
            Ship Revenue.
          </motion.h1>

          <motion.p 
            {...fadeIn}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            The marketplace for runnable AI apps, APIs, agents, and private source code. 
            No downloads. Continuous validation. Instant revocation.
          </motion.p>

          <motion.div 
            {...fadeIn}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/marketplace">
              <Button size="lg" className="gap-2 text-base px-8" data-testid="cta-explore">
                Explore Marketplace
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/creator">
              <Button size="lg" variant="outline" className="gap-2 text-base px-8" data-testid="cta-creator">
                Start Selling
              </Button>
            </Link>
          </motion.div>

          <motion.div 
            {...fadeIn}
            transition={{ delay: 0.4 }}
            className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-success" />
              <span>License &gt; File</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-success" />
              <span>Access &gt; Ownership</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-success" />
              <span>&lt;60s Revocation</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-24 px-4 border-t border-border/50">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              Four Asset Types. One Platform.
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              License anything from running AI applications to private GitHub repositories.
            </p>
          </motion.div>

          <motion.div 
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: Cpu, label: 'AI Apps', desc: 'Dockerized AI applications with GPU execution', color: 'text-chart-1' },
              { icon: Plug, label: 'APIs', desc: 'RESTful endpoints with rate limiting & metering', color: 'text-chart-2' },
              { icon: Bot, label: 'Agents', desc: 'Autonomous systems with orchestration', color: 'text-chart-3' },
              { icon: Code, label: 'Source Code', desc: 'Private repos with GitHub App access', color: 'text-chart-4' },
            ].map((item, i) => (
              <motion.div 
                key={item.label}
                variants={fadeIn}
                className="group relative p-6 rounded-xl border border-border/50 bg-card/50 hover:bg-card hover:border-primary/30 transition-all duration-300"
              >
                <div className={`inline-flex p-3 rounded-lg bg-background mb-4 ${item.color}`}>
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{item.label}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative py-24 px-4 bg-card/30 border-t border-border/50">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              Infrastructure-Grade Enforcement
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Every execution validates the license. Every revocation propagates instantly.
            </p>
          </motion.div>

          <motion.div 
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { 
                icon: Lock, 
                title: 'Mandatory License Checks',
                desc: 'Every API call, every Docker execution validates license status before proceeding. No license = no execution.',
                code: 'if (!license.valid) throw LicenseError;'
              },
              { 
                icon: RefreshCw, 
                title: 'Instant Revocation',
                desc: 'License revocation propagates across all systems in under 60 seconds. WebSocket-driven real-time invalidation.',
                code: 'revocation.propagate() // <60s'
              },
              { 
                icon: GitBranch, 
                title: 'GitHub App Integration',
                desc: 'Private repo access granted and revoked automatically based on subscription status. No manual intervention.',
                code: 'github.revokeAccess(userId, repo)'
              },
            ].map((item) => (
              <motion.div 
                key={item.title}
                variants={fadeIn}
                className="p-6 rounded-xl border border-border/50 bg-card/50"
              >
                <div className="inline-flex p-3 rounded-lg bg-primary/10 text-primary mb-4">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{item.desc}</p>
                <code className="block text-xs font-mono text-primary/80 bg-background px-3 py-2 rounded-lg">
                  {item.code}
                </code>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative py-24 px-4 border-t border-border/50">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              Built for Creators
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Stripe Connect revenue sharing, Lemon Squeezy for merchant of record. You build, we handle the rest.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {[
              { value: '85%', label: 'Revenue to Creators', sub: 'Industry-leading split' },
              { value: '<60s', label: 'Revocation Time', sub: 'Real-time propagation' },
              { value: '99.9%', label: 'Uptime SLA', sub: 'Enterprise reliability' },
              { value: '0%', label: 'Tax Hassle', sub: 'MoR handles everything' },
            ].map((stat) => (
              <div 
                key={stat.label}
                className="p-6 rounded-xl border border-border/50 bg-card/50 text-center"
              >
                <div className="text-4xl font-display font-bold text-gradient mb-1">
                  {stat.value}
                </div>
                <div className="font-medium">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.sub}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative py-24 px-4 border-t border-border/50 bg-glow-success">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-6">
              Ready to License Your AI?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join creators earning recurring revenue from their AI applications, APIs, and source code.
            </p>
            <Link href="/creator">
              <Button size="lg" className="gap-2 text-base px-8" data-testid="cta-bottom">
                Start Selling Today
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-border/50 py-12 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            <span className="font-display font-semibold">LicenseForge</span>
          </div>
          <div className="text-sm text-muted-foreground">
            © 2024 LicenseForge. Built for AI creators.
          </div>
        </div>
      </footer>
    </div>
  );
}
