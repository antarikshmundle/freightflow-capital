import { useMemo } from 'react';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText } from 'lucide-react';

type TxStatus = 'Disbursed' | 'Approved' | 'Submitted' | 'Settled';

interface Transaction {
  id: string;
  amount: string;
  riskScore: number;
  status: TxStatus;
  date: string;
  payer: string;
  yield: string;
}

const statusVariant: Record<TxStatus, 'default' | 'secondary' | 'outline' | 'destructive'> = {
  Disbursed: 'default',
  Approved: 'secondary',
  Submitted: 'outline',
  Settled: 'secondary',
};

const statusColor: Record<TxStatus, string> = {
  Disbursed: 'bg-blue-100 text-blue-700 border-blue-200',
  Approved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  Submitted: 'bg-amber-100 text-amber-700 border-amber-200',
  Settled: 'bg-gray-100 text-gray-600 border-gray-200',
};

function generateTransactions(): Transaction[] {
  const payers = ['Reliance Industries', 'Tata Steel', 'Mahindra Logistics', 'Flipkart', 'Amazon India', 'Delhivery', 'Blue Dart'];
  const statuses: TxStatus[] = ['Disbursed', 'Approved', 'Submitted', 'Settled'];
  return Array.from({ length: 8 }, (_, i) => ({
    id: `FF-2024-0${840 + i}`,
    amount: `₹${(Math.floor(Math.random() * 12) + 3)}.${Math.floor(Math.random() * 9)}L`,
    riskScore: Math.floor(Math.random() * 30) + 65,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    date: `${Math.floor(Math.random() * 28) + 1} Feb 2026`,
    payer: payers[Math.floor(Math.random() * payers.length)],
    yield: `${(12 + Math.random() * 2).toFixed(1)}%`,
  }));
}

export default function TransactionHistoryTable() {
  const transactions = useMemo(() => generateTransactions(), []);

  return (
    <div className="bg-card border border-border rounded-2xl card-shadow overflow-hidden">
      <div className="flex items-center justify-between px-6 py-5 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
            <FileText className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h2 className="font-display font-bold text-base text-foreground">Transaction History</h2>
            <p className="text-muted-foreground text-xs">{transactions.length} invoices this month</p>
          </div>
        </div>
        <Badge variant="outline" className="text-xs border-border text-muted-foreground">
          Demo Data
        </Badge>
      </div>

      <ScrollArea className="w-full">
        <Table>
          <TableHeader>
            <TableRow className="bg-secondary/50 hover:bg-secondary/50">
              <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wide">Invoice ID</TableHead>
              <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wide">Payer</TableHead>
              <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wide">Amount</TableHead>
              <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wide">Risk Score</TableHead>
              <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wide">Yield</TableHead>
              <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wide">Status</TableHead>
              <TableHead className="font-semibold text-xs text-muted-foreground uppercase tracking-wide">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((tx) => (
              <TableRow key={tx.id} className="hover:bg-secondary/30 transition-colors">
                <TableCell className="font-mono text-xs text-foreground/80 font-medium">{tx.id}</TableCell>
                <TableCell className="text-sm text-foreground/80 max-w-[140px] truncate">{tx.payer}</TableCell>
                <TableCell className="font-display font-semibold text-sm text-foreground">{tx.amount}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-12 bg-secondary rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full ${tx.riskScore >= 80 ? 'bg-emerald-500' : tx.riskScore >= 65 ? 'bg-amber-500' : 'bg-red-500'}`}
                        style={{ width: `${tx.riskScore}%` }}
                      />
                    </div>
                    <span className={`text-xs font-bold ${tx.riskScore >= 80 ? 'text-emerald-600' : tx.riskScore >= 65 ? 'text-amber-600' : 'text-red-600'}`}>
                      {tx.riskScore}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-sm font-semibold text-emerald-600">{tx.yield}</TableCell>
                <TableCell>
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${statusColor[tx.status]}`}>
                    {tx.status}
                  </span>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">{tx.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ScrollArea>
    </div>
  );
}
