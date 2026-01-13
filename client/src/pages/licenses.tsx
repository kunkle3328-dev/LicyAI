import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { 
  Shield, 
  Search, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Cpu,
  Plug,
  Bot,
  Code,
  Copy,
  Eye,
  EyeOff,
  RefreshCw,
  Ban,
  MoreVertical,
  Activity,
  Calendar
} from 'lucide-react';
import { Navbar } from '@/components/layout/navbar';
import { mockLicenses, getTypeLabel } from '@/lib/mock-data';
import { motion } from 'framer-motion';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';

const typeIcons = {
  'ai-app': Cpu,
  'api': Plug,
  'agent': Bot,
  'source-code': Code,
};

const statusConfig = {
  active: { icon: CheckCircle, color: 'text-success', bg: 'bg-success/10', border: 'border-success/20' },
  revoked: { icon: XCircle, color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/20' },
  expired: { icon: AlertCircle, color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20' },
  pending: { icon: Clock, color: 'text-muted-foreground', bg: 'bg-muted', border: 'border-muted' },
};

export default function Licenses() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLicense, setSelectedLicense] = useState<typeof mockLicenses[0] | null>(null);
  const [showKey, setShowKey] = useState(false);
  const [revokeDialogOpen, setRevokeDialogOpen] = useState(false);
  const [licenseToRevoke, setLicenseToRevoke] = useState<string | null>(null);

  const filteredLicenses = mockLicenses.filter((license) =>
    license.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    license.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getTimeSince = (dateString: string) => {
    const diff = Date.now() - new Date(dateString).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-display font-bold mb-2">
                Licenses
              </h1>
              <p className="text-muted-foreground">
                View and manage all your active and historical licenses.
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Licenses', value: mockLicenses.length, icon: Shield, color: 'text-primary' },
              { label: 'Active', value: mockLicenses.filter(l => l.status === 'active').length, icon: CheckCircle, color: 'text-success' },
              { label: 'Revoked', value: mockLicenses.filter(l => l.status === 'revoked').length, icon: XCircle, color: 'text-destructive' },
              { label: 'Total Executions', value: mockLicenses.reduce((a, l) => a + l.executionCount, 0).toLocaleString(), icon: Activity, color: 'text-chart-2' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="bg-card/50 border-border/50">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <p className="text-2xl font-display font-bold mt-1">{stat.value}</p>
                      </div>
                      <div className={`h-10 w-10 rounded-lg bg-muted/50 flex items-center justify-center ${stat.color}`}>
                        <stat.icon className="h-5 w-5" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <Card className="bg-card/50 border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-display">All Licenses</CardTitle>
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search licenses..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                    data-testid="license-search"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredLicenses.map((license, i) => {
                  const Icon = typeIcons[license.productType];
                  const status = statusConfig[license.status];
                  const StatusIcon = status.icon;
                  
                  return (
                    <motion.div
                      key={license.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className={`p-4 rounded-xl border ${license.status === 'active' ? 'border-border/50 bg-background/50' : 'border-border/30 bg-muted/20'} hover:border-primary/30 transition-colors cursor-pointer`}
                      onClick={() => setSelectedLicense(license)}
                      data-testid={`license-${license.id}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`h-12 w-12 rounded-xl ${status.bg} ${status.border} border flex items-center justify-center`}>
                            <Icon className={`h-6 w-6 ${status.color}`} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{license.productName}</span>
                              <Badge variant="outline" className="text-xs">
                                {getTypeLabel(license.productType)}
                              </Badge>
                              <Badge variant="secondary" className="text-xs capitalize">
                                {license.tier}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                              <code className="font-mono">{license.id}</code>
                              <span className="flex items-center gap-1">
                                <Activity className="h-3 w-3" />
                                {license.executionCount.toLocaleString()} executions
                              </span>
                              <span className="flex items-center gap-1">
                                <RefreshCw className="h-3 w-3" />
                                Validated {getTimeSince(license.lastValidated)}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <Badge className={`${status.bg} ${status.color} ${status.border} border gap-1`}>
                            <StatusIcon className="h-3 w-3" />
                            {license.status.charAt(0).toUpperCase() + license.status.slice(1)}
                          </Badge>
                          
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={(e) => {
                                e.stopPropagation();
                                setSelectedLicense(license);
                              }}>
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Copy className="h-4 w-4 mr-2" />
                                Copy API Key
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {license.status === 'active' && (
                                <DropdownMenuItem 
                                  className="text-destructive"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setLicenseToRevoke(license.id);
                                    setRevokeDialogOpen(true);
                                  }}
                                >
                                  <Ban className="h-4 w-4 mr-2" />
                                  Revoke License
                                </DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Dialog open={!!selectedLicense} onOpenChange={() => setSelectedLicense(null)}>
        <DialogContent className="max-w-lg">
          {selectedLicense && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display">License Details</DialogTitle>
                <DialogDescription>
                  {selectedLicense.productName} - {selectedLicense.tier} tier
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4 py-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="text-sm text-muted-foreground">License ID</span>
                  <code className="text-sm font-mono">{selectedLicense.id}</code>
                </div>
                
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <Badge className={`${statusConfig[selectedLicense.status].bg} ${statusConfig[selectedLicense.status].color}`}>
                    {selectedLicense.status}
                  </Badge>
                </div>
                
                <div className="p-3 rounded-lg bg-muted/50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">API Key</span>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShowKey(!showKey)}>
                        {showKey ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                      </Button>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <code className="block text-xs font-mono break-all">
                    {showKey ? selectedLicense.apiKey : selectedLicense.apiKey.replace(/./g, '•').slice(0, 24) + '...'}
                  </code>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-muted/50">
                    <span className="text-xs text-muted-foreground">Created</span>
                    <div className="text-sm font-medium mt-1">{formatDate(selectedLicense.createdAt)}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/50">
                    <span className="text-xs text-muted-foreground">Expires</span>
                    <div className="text-sm font-medium mt-1">{formatDate(selectedLicense.expiresAt)}</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="text-sm text-muted-foreground">Executions</span>
                  <span className="font-mono font-medium">{selectedLicense.executionCount.toLocaleString()}</span>
                </div>
                
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="text-sm text-muted-foreground">Last Validated</span>
                  <span className="text-sm">{getTimeSince(selectedLicense.lastValidated)}</span>
                </div>
              </div>
              
              <DialogFooter>
                {selectedLicense.status === 'active' && (
                  <Button 
                    variant="destructive" 
                    onClick={() => {
                      setLicenseToRevoke(selectedLicense.id);
                      setSelectedLicense(null);
                      setRevokeDialogOpen(true);
                    }}
                  >
                    <Ban className="h-4 w-4 mr-2" />
                    Revoke License
                  </Button>
                )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={revokeDialogOpen} onOpenChange={setRevokeDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-destructive font-display">Revoke License</DialogTitle>
            <DialogDescription>
              This action will immediately revoke access. The license holder will lose access within 60 seconds. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20 my-4">
            <div className="flex items-center gap-2 text-destructive">
              <AlertCircle className="h-5 w-5" />
              <span className="font-medium">Warning: Instant Propagation</span>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              All active sessions, API calls, and Docker executions will be terminated. GitHub repository access will be revoked.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRevokeDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={() => setRevokeDialogOpen(false)}>
              <Ban className="h-4 w-4 mr-2" />
              Revoke Now
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
