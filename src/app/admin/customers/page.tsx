import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const customers = [
    { id: 'usr_1', name: 'Priya Sharma', email: 'priya.sharma@example.com', totalSpent: 250.75, orders: 5, joined: '2023-01-15' },
    { id: 'usr_2', name: 'Ananya Reddy', email: 'ananya.reddy@example.com', totalSpent: 180.50, orders: 3, joined: '2023-02-20' },
    { id: 'usr_3', name: 'Sana Khan', email: 'sana.khan@example.com', totalSpent: 450.00, orders: 8, joined: '2023-03-05' },
    { id: 'usr_4', name: 'Riya Singh', email: 'riya.singh@example.com', totalSpent: 80.20, orders: 2, joined: '2023-04-10' },
    { id: 'usr_5', name: 'Neha Gupta', email: 'neha.gupta@example.com', totalSpent: 500.00, orders: 10, joined: '2023-05-21' },
    { id: 'usr_6', name: 'Aarav Patel', email: 'aarav.patel@example.com', totalSpent: 95.00, orders: 1, joined: '2024-01-10' },
    { id: 'usr_7', name: 'Mira Desai', email: 'mira.desai@example.com', totalSpent: 320.40, orders: 6, joined: '2024-02-18' },
]

export default function AdminCustomersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Customers</CardTitle>
        <CardDescription>View and manage your customers.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="hidden sm:table-cell">Email</TableHead>
              <TableHead className="hidden md:table-cell">Total Orders</TableHead>
              <TableHead className="hidden md:table-cell">Joined</TableHead>
              <TableHead className="text-right">Total Spent</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customers.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                       <AvatarImage src={`https://picsum.photos/seed/${customer.id}/100/100`} alt={customer.name} data-ai-hint="person face" />
                       <AvatarFallback>{customer.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="font-medium">{customer.name}</div>
                  </div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">{customer.email}</TableCell>
                <TableCell className="hidden md:table-cell">{customer.orders}</TableCell>
                <TableCell className="hidden md:table-cell">{customer.joined}</TableCell>
                <TableCell className="text-right">${customer.totalSpent.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
