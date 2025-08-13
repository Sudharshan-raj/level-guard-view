import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Droplets, AlertTriangle, CheckCircle } from "lucide-react";

interface WaterGaugeProps {
  currentLevel: number;
  maxLevel: number;
  warningThreshold: number;
  criticalThreshold: number;
  unit: string;
}

export function WaterGauge({ 
  currentLevel, 
  maxLevel, 
  warningThreshold, 
  criticalThreshold,
  unit 
}: WaterGaugeProps) {
  const percentage = Math.min((currentLevel / maxLevel) * 100, 100);
  
  const getStatus = () => {
    if (currentLevel >= criticalThreshold) return 'critical';
    if (currentLevel >= warningThreshold) return 'warning';
    return 'safe';
  };

  const status = getStatus();
  
  const getStatusIcon = () => {
    switch (status) {
      case 'critical':
        return <AlertTriangle className="h-5 w-5" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5" />;
      default:
        return <CheckCircle className="h-5 w-5" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'critical':
        return 'water-critical';
      case 'warning':
        return 'water-warning';
      default:
        return 'water-safe';
    }
  };

  const getGradientClass = () => {
    switch (status) {
      case 'critical':
        return 'bg-gradient-critical';
      case 'warning':
        return 'bg-gradient-warning';
      default:
        return 'bg-gradient-safe';
    }
  };

  return (
    <Card className="shadow-water border-0 bg-gradient-water">
      <CardHeader className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <Droplets className="h-6 w-6 text-primary animate-water-pulse" />
          <CardTitle className="text-2xl font-bold">Current Water Level</CardTitle>
        </div>
        <Badge 
          variant="secondary" 
          className={`bg-${getStatusColor()} text-${getStatusColor()}-foreground border-0 shadow-sm px-4 py-1`}
        >
          <div className="flex items-center gap-2">
            {getStatusIcon()}
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </div>
        </Badge>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Main Level Display */}
        <div className="text-center space-y-2">
          <div className="text-6xl font-bold text-primary animate-level-rise">
            {currentLevel.toFixed(1)}
          </div>
          <div className="text-xl text-muted-foreground">{unit}</div>
        </div>

        {/* Visual Gauge */}
        <div className="relative">
          <div className="w-full h-16 bg-secondary rounded-full overflow-hidden shadow-inner">
            <div 
              className={`h-full ${getGradientClass()} rounded-full transition-all duration-1000 ease-out animate-level-rise shadow-glow`}
              style={{ width: `${percentage}%` }}
            />
          </div>
          
          {/* Threshold markers */}
          <div className="relative mt-2 h-2">
            <div 
              className="absolute w-1 h-6 bg-water-warning opacity-70 rounded-full"
              style={{ left: `${(warningThreshold / maxLevel) * 100}%` }}
            />
            <div 
              className="absolute w-1 h-6 bg-water-critical opacity-70 rounded-full"
              style={{ left: `${(criticalThreshold / maxLevel) * 100}%` }}
            />
          </div>
        </div>

        {/* Status Details */}
        <div className="grid grid-cols-3 gap-4 text-center text-sm">
          <div>
            <div className="font-semibold text-water-safe">Safe</div>
            <div className="text-muted-foreground">0 - {warningThreshold} {unit}</div>
          </div>
          <div>
            <div className="font-semibold text-water-warning">Warning</div>
            <div className="text-muted-foreground">{warningThreshold} - {criticalThreshold} {unit}</div>
          </div>
          <div>
            <div className="font-semibold text-water-critical">Critical</div>
            <div className="text-muted-foreground">{criticalThreshold}+ {unit}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}