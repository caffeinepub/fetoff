import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import { useIsCallerAdmin, useAdminGetAllSubscriptions, useAdminGetAllMealData } from '@/hooks/useQueries';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function AdminPage() {
  const { identity, login } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminCheckLoading } = useIsCallerAdmin();
  const { data: subscriptions, isLoading: subsLoading } = useAdminGetAllSubscriptions();
  const { data: mealData, isLoading: mealLoading } = useAdminGetAllMealData();

  if (!identity) {
    return (
      <section className="py-20 bg-gray-50 min-h-[60vh] flex items-center justify-center">
        <div className="container mx-auto px-6">
          <Alert className="max-w-md mx-auto">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Authentication Required</AlertTitle>
            <AlertDescription className="mt-2">
              Please sign in to access the admin panel.
            </AlertDescription>
            <Button onClick={login} className="mt-4 w-full">
              Sign In
            </Button>
          </Alert>
        </div>
      </section>
    );
  }

  if (adminCheckLoading) {
    return (
      <section className="py-20 bg-gray-50 min-h-[60vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </section>
    );
  }

  if (!isAdmin) {
    return (
      <section className="py-20 bg-gray-50 min-h-[60vh] flex items-center justify-center">
        <div className="container mx-auto px-6">
          <Alert className="max-w-md mx-auto" variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Access Denied</AlertTitle>
            <AlertDescription className="mt-2">
              You do not have permission to access the admin panel.
            </AlertDescription>
          </Alert>
        </div>
      </section>
    );
  }

  const formatTime = (time: bigint) => {
    const timeStr = time.toString().padStart(4, '0');
    return `${timeStr.slice(0, 2)}:${timeStr.slice(2)}`;
  };

  return (
    <section className="py-8 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-serif text-gray-900 mb-2">Admin Panel</h1>
          <p className="text-gray-600">Manage subscriptions and orders</p>
        </div>

        <Tabs defaultValue="subscriptions" className="space-y-6">
          <TabsList>
            <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
            <TabsTrigger value="meals">Meal Requests</TabsTrigger>
            <TabsTrigger value="feedback">Feedback</TabsTrigger>
          </TabsList>

          <TabsContent value="subscriptions">
            <Card>
              <CardHeader>
                <CardTitle>Active Subscriptions</CardTitle>
                <CardDescription>View all user subscriptions and delivery details</CardDescription>
              </CardHeader>
              <CardContent>
                {subsLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
                  </div>
                ) : subscriptions && subscriptions.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User ID</TableHead>
                        <TableHead>Plan</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Address</TableHead>
                        <TableHead>Breakfast</TableHead>
                        <TableHead>Lunch</TableHead>
                        <TableHead>Dinner</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {subscriptions.map(([userId, sub]) => (
                        <TableRow key={userId}>
                          <TableCell className="font-mono text-xs">{userId.slice(0, 8)}...</TableCell>
                          <TableCell>{sub.plan}</TableCell>
                          <TableCell>
                            <Badge variant={sub.status === 'Active' ? 'default' : 'secondary'}>
                              {sub.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{sub.vegPref ? 'Veg' : 'Non-Veg'}</TableCell>
                          <TableCell className="max-w-xs truncate">{sub.deliveryPrefs.address}</TableCell>
                          <TableCell>{formatTime(sub.deliveryPrefs.mealTimes.breakfast)}</TableCell>
                          <TableCell>{formatTime(sub.deliveryPrefs.mealTimes.lunch)}</TableCell>
                          <TableCell>{formatTime(sub.deliveryPrefs.mealTimes.dinner)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <p className="text-center text-gray-500 py-8">No subscriptions found</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="meals">
            <Card>
              <CardHeader>
                <CardTitle>Meal Requests</CardTitle>
                <CardDescription>View and manage user meal swap requests</CardDescription>
              </CardHeader>
              <CardContent>
                {mealLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
                  </div>
                ) : mealData && mealData.requests.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User ID</TableHead>
                        <TableHead>Meal Type</TableHead>
                        <TableHead>Request</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mealData.requests.flatMap(([userId, requests]) =>
                        requests.map((req, idx) => (
                          <TableRow key={`${userId}-${idx}`}>
                            <TableCell className="font-mono text-xs">{userId.slice(0, 8)}...</TableCell>
                            <TableCell>{req.mealType}</TableCell>
                            <TableCell className="max-w-md truncate">{req.request}</TableCell>
                            <TableCell>
                              <Badge variant={req.status === 'Pending' ? 'secondary' : 'default'}>
                                {req.status}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                ) : (
                  <p className="text-center text-gray-500 py-8">No meal requests found</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="feedback">
            <Card>
              <CardHeader>
                <CardTitle>Meal Feedback</CardTitle>
                <CardDescription>View user ratings and feedback</CardDescription>
              </CardHeader>
              <CardContent>
                {mealLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
                  </div>
                ) : mealData && mealData.feedback.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User ID</TableHead>
                        <TableHead>Meal Type</TableHead>
                        <TableHead>Rating</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mealData.feedback.flatMap(([userId, feedbacks]) =>
                        feedbacks.map((fb, idx) => (
                          <TableRow key={`${userId}-${idx}`}>
                            <TableCell className="font-mono text-xs">{userId.slice(0, 8)}...</TableCell>
                            <TableCell>{fb.mealType}</TableCell>
                            <TableCell>
                              <div className="flex gap-1">
                                {Array.from({ length: Number(fb.rating) }).map((_, i) => (
                                  <span key={i}>⭐</span>
                                ))}
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                ) : (
                  <p className="text-center text-gray-500 py-8">No feedback found</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
