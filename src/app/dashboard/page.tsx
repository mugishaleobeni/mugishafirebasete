import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { redirect } from 'next/navigation';

export default function DashboardPage() {
    async function logout() {
        'use server';
        // In a real app, this would clear the user's session cookie.
        redirect('/login');
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <Card className="w-full max-w-md shadow-lg">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold">Welcome to AuthFlow</CardTitle>
                    <CardDescription>
                        You have successfully logged in to your dashboard.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4 text-sm text-muted-foreground">
                        <p>This is a protected area. In a real application, you would see your user-specific data here.</p>
                        <p>
                            <strong>Session Management:</strong> Your session would be maintained to keep you logged in.
                        </p>
                        <p>
                            <strong>Account Deletion:</strong> An option to delete your account would typically be available in a separate user settings or profile page.
                        </p>
                    </div>
                </CardContent>
                <CardFooter>
                    <form action={logout} className="w-full">
                        <Button variant="destructive" className="w-full">
                            Log Out
                        </Button>
                    </form>
                </CardFooter>
            </Card>
        </div>
    );
}
