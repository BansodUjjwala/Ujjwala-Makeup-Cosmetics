
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Home, Plus } from "lucide-react"

const savedAddresses = [
  {
    id: 1,
    name: "Ujjwala",
    address: '123 Beauty Lane, Apt 4B',
    cityStateZip: 'New York, NY 10001',
    country: 'United States',
    isDefault: true,
  },
  {
    id: 2,
    name: "Ujjwala (Work)",
    address: "456 Commerce St, Suite 500",
    cityStateZip: "New York, NY 10007",
    country: "United States",
    isDefault: false,
  }
];

export default function AddressesPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline text-2xl">Manage Addresses</CardTitle>
          <CardDescription>Add, edit, or remove your shipping addresses.</CardDescription>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add New
        </Button>
      </CardHeader>
      <CardContent>
        {savedAddresses.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {savedAddresses.map(addr => (
              <Card key={addr.id} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="text-lg flex justify-between items-start">
                    {addr.name}
                    {addr.isDefault && <span className="text-xs bg-primary/20 text-primary font-medium px-2 py-1 rounded-full">Default</span>}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <address className="not-italic text-sm text-muted-foreground">
                    {addr.address}<br />
                    {addr.cityStateZip}<br />
                    {addr.country}
                  </address>
                </CardContent>
                <CardContent className="flex gap-2">
                  <Button variant="outline" size="sm">Edit</Button>
                  <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">Remove</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
           <div className="text-center py-10">
            <Home className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground">You have no saved addresses.</p>
            <p className="text-sm text-muted-foreground">Add an address to make checkout faster.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
