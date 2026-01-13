import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { 
  Key, 
  Zap, 
  Shield, 
  Clock, 
  TrendingUp,
  AlertCircle,
  CheckCircle,
  XCircle,
  ExternalLink,
  Copy,
  Eye,
  EyeOff,
  MoreVertical,
  Cpu,
  Plug,
  Bot,
  Code
} from 'lucide-react';
import { Navbar } from '@/components/layout/navbar';
import { 
  mockSubscriptions, 
  mockApiKeys, 
  mockLicenses,
  getStatusColor 
} from '@/lib/mock-data';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const typeIcons = {
  'ai-app': Cpu,
  'api': Plug,
  'agent': Bot,
  'source-code': Code,
};

function StatusBadge({ status }: { status: string }) {
  const icons = {
    active: CheckCircle,
    revoked: XCircle,
    expired: AlertCircle,
    pending: Clock,
    past_due: AlertCircle,
    cancelled: XCircle,
    paused: Clock,
  };
  const Icon = icons[status as keyof typeof icons] || Clock;
  
  return (
    <Badge 
      variant={status === 'active' ? 'default' : 'secondary'} 
      className={`gap-1 ${status === 'active' ? 'bg-success/10 text-success border-success/20' : ''}`}
    >
      <Icon className="h-3 w-3" />
      {status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ')}
    </Badge>
  );
}

function ApiKeyRow({ apiKey, index }: { apiKey: typeof mockApiKeys[0], index: number }) {
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(apiKey.key);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-card/30"
    >
      <div className="flex items-center gap-4">
        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Key className="h-5 w-5 text-primary" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-medium">{apiKey.name}</span>
            <StatusBadge status={apiKey.status} />
          </div>
          <div className="flex items-center gap-2 mt-1">
            <code className="text-xs font-mono text-muted-foreground bg-muted/50 px-2 py-0.5 rounded">
              {showKey ? apiKey.key : apiKey.maskedKey}
            </code>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-6 w-6"
              onClick={() => setShowKey(!showKey)}
              data-testid={`toggle-key-${apiKey.id}`}
            >
              {showKey ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-6 w-6"
              onClick={copyToClipboard}
              data-testid={`copy-key-${apiKey.id}`}
            >
              {copied ? <CheckCircle className="h-3 w-3 text-success" /> : <Copy className="h-3 w-3" />}
            </Button>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-6 text-sm">
        <div className="text-right">
          <div className="text-muted-foreground">Requests</div>
          <div className="font-mono">{apiKey.requestCount.toLocaleString()}</div>
        </div>
        <div className="text-right">
          <div className="text-muted-foreground">Rate Limit</div>
          <div className="font-mono">{apiKey.rateLimit}/min</div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Regenerate Key</DropdownMenuItem>
            <DropdownMenuItem>View Usage</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">Revoke Key</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </motion.div>
  );
}

export default function Dashboard() {
  const activeLicenses = mockLicenses.filter(l => l.status === 'active');
  const totalExecutions = mockLicenses.reduce((acc, l) => acc + l.executionCount, 0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-display font-bold mb-2">
                Dashboard
              </h1>
              <p className="text-muted-foreground">
                Manage your licenses, subscriptions, and API keys.
              </p>
            </div>
            <Link href="/marketplace">
              <Button className="gap-2" data-testid="btn-browse">
                <Zap className="h-4 w-4" />
                Browse Marketplace
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Active Licenses', value: activeLicenses.length, icon: Shield, color: 'text-success' },
              { label: 'Active Subscriptions', value: mockSubscriptions.length, icon: Zap, color: 'text-primary' },
              { label: 'API Keys', value: mockApiKeys.length, icon: Key, color: 'text-chart-2' },
              { label: 'Total Executions', value: totalExecutions.toLocaleString(), icon: TrendingUp, color: 'text-chart-3' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="bg-card/50 border-border/50">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <p className="text-3xl font-display font-bold mt-1">{stat.value}</p>
                      </div>
                      <div className={`h-12 w-12 rounded-xl bg-muted/50 flex items-center justify-center ${stat.color}`}>
                        <stat.icon className="h-6 w-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="bg-card/50 border-border/50">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg font-display">Active Subscriptions</CardTitle>
                <Link href="/subscriptions">
                  <Button variant="ghost" size="sm" className="gap-1">
                    View All <ExternalLink className="h-3 w-3" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockSubscriptions.map((sub, i) => (
                  <motion.div
                    key={sub.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-background/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Zap className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium">{sub.productName}</div>
                        <div className="text-xs text-muted-foreground">
                          {sub.tier.charAt(0).toUpperCase() + sub.tier.slice(1)} Plan
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-display font-bold">${sub.amount}<span className="text-xs text-muted-foreground font-normal">/mo</span></div>
                      <StatusBadge status={sub.status} />
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg font-display">Recent Licenses</CardTitle>
                <Link href="/licenses">
                  <Button variant="ghost" size="sm" className="gap-1">
                    View All <ExternalLink className="h-3 w-3" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockLicenses.slice(0, 3).map((license, i) => {
                  const Icon = typeIcons[license.productType];
                  return (
                    <motion.div
                      key={license.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-background/50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-muted/50 flex items-center justify-center">
                          <Icon className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <div className="font-medium">{license.productName}</div>
                          <code className="text-xs font-mono text-muted-foreground">
                            {license.id}
                          </code>
                        </div>
                      </div>
                      <StatusBadge status={license.status} />
                    </motion.div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          <Card className="mt-8 bg-card/50 border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-display">API Keys</CardTitle>
              <Button size="sm" className="gap-1" data-testid="btn-new-key">
                <Key className="h-4 w-4" />
                Generate New Key
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockApiKeys.map((apiKey, i) => (
                <ApiKeyRow key={apiKey.id} apiKey={apiKey} index={i} />
              ))}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
