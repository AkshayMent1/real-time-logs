import  { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { io, Socket } from 'socket.io-client';
import LogsTable from './LogsTable';
import Filters from './Filters';
import StatsChart from './StatsChart';
import type { FiltersState, Log } from './_types.ts/logs';


const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
const WS = import.meta.env.VITE_WS_URL || 'http://localhost:4000';

export default function App() {
  const [logs, setLogs] = useState<Log[]>([]);
  const [filters, setFilters] = useState<FiltersState>({ level: '', service: '', q: '' });
  const socketRef = useRef<Socket | null>(null);
  const [newLogsAdded, setNewLogsAdded] = useState<boolean>(false)

  async function fetchLogs() {
    try {
      const params = { limit: 100, ...filters };
      const res = await axios.get<{ data: Log[] }>(`${API}/logs`, { params });
      setLogs(res.data.data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchLogs();
    const t = setInterval(fetchLogs, 5000);
    return () => clearInterval(t);
  }, [filters]);

  useEffect(() => {
    socketRef.current = io(WS);
    socketRef.current.on('connect', () => console.log('connected to ws'));
    socketRef.current.on('new_log', (log: Log) => {
      const matchesLevel = !filters.level || log.level === filters.level;
      const matchesService = !filters.service || log.service === filters.service;
      const matchesQ = !filters.q || (log.message && log.message.toLowerCase().includes(filters.q.toLowerCase()));
      if (matchesLevel && matchesService && matchesQ) {
        setLogs(prev => [log, ...prev].slice(0, 200));
        setNewLogsAdded(true)
        setTimeout(() => {
            setNewLogsAdded(false)
        }, 2000);
      }
    });
    return () => {
      socketRef.current?.disconnect();
    };
  }, [filters]);

  return (
    <div className="app">
      <h1>Real-Time Log Analyzer</h1>
      <Filters filters={filters} setFilters={setFilters} />
      <StatsChart apiBase={API} />
      <LogsTable newLogAdded={newLogsAdded} logs={logs} />
    </div>
  );
}
