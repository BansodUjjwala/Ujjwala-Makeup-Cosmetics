import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function ProfilePage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Welcome to Your Dashboard</CardTitle>
        <CardDescription>
          From here you can manage your orders, wishlist, addresses, and account settings.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p>Hello, Ujjwala!</p>
        <div className="flex flex-wrap gap-4">
            <Button asChild variant="outline"><Link href="/profile/orders">View Orders</Link></Button>
            <Button asChild variant="outline"><Link href="/profile/settings">Edit Profile</Link></Button>
        </div>
      </CardContent>
    </Card>
  )
}
