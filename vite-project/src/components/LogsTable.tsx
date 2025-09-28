
interface Log {
  _id?: string;
  id?: string;
  timestamp: string;
  level: string;
  service: string;
  message: string;
}

interface Props {
  logs: Log[];
  newLogAdded:boolean;
}

export default function LogsTable({ logs,newLogAdded }: Props) {
  return (
    <div className="logs">
      <table>
        <thead>
          <tr><th>Timestamp</th><th>Level</th><th>Service</th><th>Message</th></tr>
        </thead>
        <tbody>
          {logs.map((l,index) => (
            <tr key={l._id || l.id} style={{
                background:newLogAdded && index==0 ?"#00ff006e":""
            }}>
              <td>{new Date(l.timestamp).toLocaleString()}</td>
              <td>{l.level}</td>
              <td>{l.service}</td>
              <td>{l.message}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
