import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  DollarSign, 
  Users, 
  TrendingUp, 
  Package,
  Plus,
  ExternalLink,
  CheckCircle,
  Clock,
  BarChart3,
  GitBranch,
  CreditCard,
  Settings,
  Cpu,
  Plug,
  Bot,
  Code,
  MoreVertical,
  Eye
} from 'lucide-react';
import { Navbar } from '@/components/layout/navbar';
import { mockProducts, mockCreator, mockRevenueData, getTypeLabel } from '@/lib/mock-data';
import { motion } from 'framer-motion';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const typeIcons = {
  'ai-app': Cpu,
  'api': Plug,
  'agent': Bot,
  'source-code': Code,
};

export default function Creator() {
  const creatorProducts = mockProducts.slice(0, 3);
  
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-2xl font-mono text-primary">
                {mockCreator.avatar}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-3xl font-display font-bold">
                    {mockCreator.name}
                  </h1>
                  {mockCreator.verified && (
                    <Badge variant="secondary" className="gap-1">
                      <CheckCircle className="h-3 w-3 text-success" />
                      Verified
                    </Badge>
                  )}
                </div>
                <p className="text-muted-foreground mt-1">
                  {mockCreator.bio}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="gap-2" data-testid="btn-settings">
                <Settings className="h-4 w-4" />
                Settings
              </Button>
              <Button className="gap-2" data-testid="btn-new-product">
                <Plus className="h-4 w-4" />
                New Product
              </Button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Revenue', value: `$${mockCreator.totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-success', trend: '+23%' },
              { label: 'Subscribers', value: mockCreator.totalSubscribers.toLocaleString(), icon: Users, color: 'text-primary', trend: '+12%' },
              { label: 'Products', value: mockCreator.products, icon: Package, color: 'text-chart-2', trend: null },
              { label: 'Avg. Rating', value: '4.8', icon: TrendingUp, color: 'text-warning', trend: null },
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
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-3xl font-display font-bold">{stat.value}</p>
                          {stat.trend && (
                            <Badge variant="secondary" className="text-success text-xs">
                              {stat.trend}
                            </Badge>
                          )}
                        </div>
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

          <div className="flex items-center gap-4 mb-6">
            {mockCreator.stripeConnected ? (
              <Badge variant="secondary" className="gap-1.5 py-1.5">
                <CreditCard className="h-3.5 w-3.5 text-success" />
                Stripe Connected
              </Badge>
            ) : (
              <Button variant="outline" size="sm" className="gap-2">
                <CreditCard className="h-4 w-4" />
                Connect Stripe
              </Button>
            )}
            <Badge variant="secondary" className="gap-1.5 py-1.5">
              <GitBranch className="h-3.5 w-3.5" />
              GitHub App Installed
            </Badge>
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="bg-card/50">
              <TabsTrigger value="overview" className="gap-2">
                <BarChart3 className="h-4 w-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="products" className="gap-2">
                <Package className="h-4 w-4" />
                Products
              </TabsTrigger>
              <TabsTrigger value="payouts" className="gap-2">
                <DollarSign className="h-4 w-4" />
                Payouts
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="bg-card/50 border-border/50">
                  <CardHeader>
                    <CardTitle className="text-lg font-display">Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={mockRevenueData}>
                          <defs>
                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="hsl(262 83% 58%)" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="hsl(262 83% 58%)" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 4% 16%)" />
                          <XAxis dataKey="month" stroke="hsl(240 5% 55%)" fontSize={12} />
                          <YAxis stroke="hsl(240 5% 55%)" fontSize={12} tickFormatter={(v) => `$${v/1000}k`} />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: 'hsl(240 6% 8%)', 
                              border: '1px solid hsl(240 4% 16%)',
                              borderRadius: '8px',
                              fontSize: '12px'
                            }} 
                            formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="revenue" 
                            stroke="hsl(262 83% 58%)" 
                            strokeWidth={2}
                            fillOpacity={1} 
                            fill="url(#colorRevenue)" 
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card/50 border-border/50">
                  <CardHeader>
                    <CardTitle className="text-lg font-display">Subscriptions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={mockRevenueData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 4% 16%)" />
                          <XAxis dataKey="month" stroke="hsl(240 5% 55%)" fontSize={12} />
                          <YAxis stroke="hsl(240 5% 55%)" fontSize={12} />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: 'hsl(240 6% 8%)', 
                              border: '1px solid hsl(240 4% 16%)',
                              borderRadius: '8px',
                              fontSize: '12px'
                            }} 
                          />
                          <Bar dataKey="subscriptions" fill="hsl(173 80% 40%)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-card/50 border-border/50">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg font-display">Top Products</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {creatorProducts.map((product, i) => {
                      const Icon = typeIcons[product.type];
                      return (
                        <motion.div
                          key={product.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-background/50"
                        >
                          <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                              <Icon className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{product.name}</span>
                                <Badge variant="outline" className="text-xs">
                                  {getTypeLabel(product.type)}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                                <span>{product.stats.subscribers.toLocaleString()} subscribers</span>
                                <span>{product.stats.executions.toLocaleString()} executions</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <div className="text-lg font-display font-bold text-success">
                                ${product.stats.revenue.toLocaleString()}
                              </div>
                              <div className="text-xs text-muted-foreground">total revenue</div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="products" className="space-y-6">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {creatorProducts.map((product, i) => {
                  const Icon = typeIcons[product.type];
                  return (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Card className="bg-card/50 border-border/50 hover:border-primary/30 transition-colors">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                <Icon className="h-5 w-5" />
                              </div>
                              <div>
                                <h3 className="font-display font-semibold">{product.name}</h3>
                                <Badge variant={product.status === 'active' ? 'default' : 'secondary'} className="mt-1 text-xs">
                                  {product.status}
                                </Badge>
                              </div>
                            </div>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Eye className="h-4 w-4 mr-2" />
                                  View
                                </DropdownMenuItem>
                                <DropdownMenuItem>Edit</DropdownMenuItem>
                                <DropdownMenuItem>Analytics</DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive">Suspend</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-3 gap-2 text-center">
                            <div className="p-2 rounded-lg bg-muted/50">
                              <div className="text-lg font-display font-bold">{product.stats.subscribers}</div>
                              <div className="text-[10px] text-muted-foreground">Subs</div>
                            </div>
                            <div className="p-2 rounded-lg bg-muted/50">
                              <div className="text-lg font-display font-bold">${product.pricing.starter}</div>
                              <div className="text-[10px] text-muted-foreground">From</div>
                            </div>
                            <div className="p-2 rounded-lg bg-muted/50">
                              <div className="text-lg font-display font-bold">{product.stats.rating}</div>
                              <div className="text-[10px] text-muted-foreground">Rating</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card className="h-full bg-card/30 border-dashed border-2 border-border/50 hover:border-primary/30 transition-colors flex items-center justify-center min-h-[200px] cursor-pointer group">
                    <div className="text-center">
                      <div className="h-12 w-12 rounded-xl bg-muted/50 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/10 transition-colors">
                        <Plus className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      <p className="font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                        Add New Product
                      </p>
                    </div>
                  </Card>
                </motion.div>
              </div>
            </TabsContent>

            <TabsContent value="payouts" className="space-y-6">
              <Card className="bg-card/50 border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg font-display">Payout History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { date: 'Jan 1, 2024', amount: 12450, status: 'paid' },
                      { date: 'Dec 1, 2023', amount: 9820, status: 'paid' },
                      { date: 'Nov 1, 2023', amount: 8340, status: 'paid' },
                      { date: 'Oct 1, 2023', amount: 7210, status: 'paid' },
                    ].map((payout, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-background/50"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
                            <DollarSign className="h-5 w-5 text-success" />
                          </div>
                          <div>
                            <div className="font-medium">${payout.amount.toLocaleString()}</div>
                            <div className="text-xs text-muted-foreground">{payout.date}</div>
                          </div>
                        </div>
                        <Badge variant="secondary" className="gap-1 bg-success/10 text-success border-success/20">
                          <CheckCircle className="h-3 w-3" />
                          Paid
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="mt-6 p-4 rounded-xl bg-muted/30 border border-border/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-muted-foreground">Next Payout</div>
                        <div className="text-2xl font-display font-bold mt-1">$8,420</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Scheduled</div>
                        <div className="flex items-center gap-1.5 mt-1">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">Feb 1, 2024</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
