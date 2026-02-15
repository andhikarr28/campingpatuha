import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { FileText } from 'lucide-react';

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        title="Reports"
        description="Generate and view detailed sales and purchase reports."
      />
      <Card className="flex min-h-[400px] flex-col items-center justify-center border-dashed">
        <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <FileText className="h-8 w-8 text-muted-foreground" />
            </div>
          <CardTitle>Reports Feature Coming Soon</CardTitle>
          <CardDescription>
            This section will contain advanced reporting tools, including<br/> 
            daily/monthly filtering and data visualization.
          </CardDescription>
        </CardHeader>
      </Card>
    </>
  );
}
