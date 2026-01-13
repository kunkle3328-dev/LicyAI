import { useState } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Star, 
  Users, 
  Zap, 
  Filter,
  Cpu,
  Plug,
  Bot,
  Code,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { Navbar } from '@/components/layout/navbar';
import { mockProducts, getTypeLabel, type Product } from '@/lib/mock-data';
import { motion } from 'framer-motion';

const typeIcons = {
  'ai-app': Cpu,
  'api': Plug,
  'agent': Bot,
  'source-code': Code,
};

function ProductCard({ product }: { product: Product }) {
  const Icon = typeIcons[product.type];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="h-full flex flex-col bg-card/50 border-border/50 hover:border-primary/30 transition-colors group">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-semibold leading-tight group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <div className="h-5 w-5 rounded-full bg-muted flex items-center justify-center text-[10px] font-mono">
                    {product.creatorAvatar}
                  </div>
                  <span className="text-xs text-muted-foreground">{product.creatorName}</span>
                </div>
              </div>
            </div>
            {product.featured && (
              <Badge variant="secondary" className="text-xs gap-1">
                <TrendingUp className="h-3 w-3" />
                Featured
              </Badge>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 pb-4">
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {product.description}
          </p>
          
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="outline" className="text-xs">
              {getTypeLabel(product.type)}
            </Badge>
            {product.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>

        <CardFooter className="pt-4 border-t border-border/50 flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 text-warning fill-warning" />
              <span>{product.stats.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              <span>{product.stats.subscribers.toLocaleString()}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-display font-bold">
              ${product.pricing.starter}
              <span className="text-xs text-muted-foreground font-normal">/mo</span>
            </div>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

export default function Marketplace() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');

  const filteredProducts = mockProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || product.type === selectedType;
    return matchesSearch && matchesType;
  });

  const featuredProducts = filteredProducts.filter(p => p.featured);
  const regularProducts = filteredProducts.filter(p => !p.featured);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl font-display font-bold mb-3">
              Marketplace
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover and license AI applications, APIs, agents, and source code.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="search-input"
              />
            </div>
            
            <Tabs value={selectedType} onValueChange={setSelectedType}>
              <TabsList className="bg-card/50">
                <TabsTrigger value="all" data-testid="filter-all">All</TabsTrigger>
                <TabsTrigger value="ai-app" className="gap-1.5" data-testid="filter-ai-app">
                  <Cpu className="h-3.5 w-3.5" />
                  Apps
                </TabsTrigger>
                <TabsTrigger value="api" className="gap-1.5" data-testid="filter-api">
                  <Plug className="h-3.5 w-3.5" />
                  APIs
                </TabsTrigger>
                <TabsTrigger value="agent" className="gap-1.5" data-testid="filter-agent">
                  <Bot className="h-3.5 w-3.5" />
                  Agents
                </TabsTrigger>
                <TabsTrigger value="source-code" className="gap-1.5" data-testid="filter-source">
                  <Code className="h-3.5 w-3.5" />
                  Source
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {featuredProducts.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-6">
                <Zap className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-display font-semibold">Featured</h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredProducts.map((product) => (
                  <Link key={product.id} href={`/product/${product.id}`}>
                    <ProductCard product={product} />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-xl font-display font-semibold mb-6">All Products</h2>
            {regularProducts.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {regularProducts.map((product) => (
                  <Link key={product.id} href={`/product/${product.id}`}>
                    <ProductCard product={product} />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 text-muted-foreground">
                <p>No products found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
