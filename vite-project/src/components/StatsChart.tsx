import  { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface StatsResponse {
  counts: { INFO: number; WARN: number; ERROR: number };
}

interface Props {
  apiBase: string;
}

export default function StatsChart({ apiBase }: Props) {
  const [data, setData] = useState<{ name: string; value: number }[]>([]);

  async function fetchStats() {
    try {
      const res = await axios.get<StatsResponse>(`${apiBase}/logs/stats`, { params: { window: 60 } });
      const counts = res.data.counts;
      const d = [
        { name: 'INFO', value: counts.INFO || 0 },
        { name: 'WARN', value: counts.WARN || 0 },
        { name: 'ERROR', value: counts.ERROR || 0 },
      ];
      setData(d);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchStats();
    const t = setInterval(fetchStats, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="showchart" style={{ width: '50%', height: 200,margin:"auto" }}>
        <h2>Recent Stats (1 min)</h2>
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
