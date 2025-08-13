import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { TrendingUp } from "lucide-react";

interface WaterChartProps {
  data: Array<{
    time: string;
    level: number;
    timestamp: number;
  }>;
  warningThreshold: number;
  criticalThreshold: number;
  unit: string;
}

export function WaterChart({ data, warningThreshold, criticalThreshold, unit }: WaterChartProps) {
  const formatTime = (timeStr: string) => {
    const time = new Date(timeStr);
    return time.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const customTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border rounded-lg p-3 shadow-lg">
          <p className="font-semibold">{formatTime(label)}</p>
          <p className="text-primary">
            Level: <span className="font-bold">{payload[0].value} {unit}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          <CardTitle>Water Level Trends</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis 
                dataKey="time" 
                tickFormatter={formatTime}
                className="text-xs"
              />
              <YAxis 
                domain={['dataMin - 0.5', 'dataMax + 0.5']}
                className="text-xs"
                label={{ value: `Level (${unit})`, angle: -90, position: 'insideLeft' }}
              />
              <Tooltip content={customTooltip} />
              
              {/* Threshold lines */}
              <ReferenceLine 
                y={warningThreshold} 
                stroke="hsl(var(--water-warning))" 
                strokeDasharray="5 5"
                label={{ value: "Warning", position: "top" }}
              />
              <ReferenceLine 
                y={criticalThreshold} 
                stroke="hsl(var(--water-critical))" 
                strokeDasharray="5 5"
                label={{ value: "Critical", position: "top" }}
              />
              
              <Line 
                type="monotone" 
                dataKey="level" 
                stroke="hsl(var(--primary))" 
                strokeWidth={3}
                dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: 'hsl(var(--primary))', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}