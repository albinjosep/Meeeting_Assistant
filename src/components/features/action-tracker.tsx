'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal } from 'lucide-react';
import { Button } from '../ui/button';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import {
  updateDocumentNonBlocking,
  deleteDocumentNonBlocking,
} from '@/firebase/non-blocking-updates';

export default function ActionTracker() {
  const [isClient, setIsClient] = useState(false);
  const { user } = useUser();
  const firestore = useFirestore();

  const actionItemsQuery = useMemoFirebase(
    () =>
      user && firestore
        ? collection(firestore, 'users', user.uid, 'actionItems')
        : null,
    [user, firestore]
  );
  const { data: actionItems, isLoading } = useCollection(actionItemsQuery);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleUpdateStatus = (id: string, status: string) => {
    if (!firestore || !user) return;
    const itemRef = doc(firestore, 'users', user.uid, 'actionItems', id);
    updateDocumentNonBlocking(itemRef, { status });
  };

  const handleDelete = (id: string) => {
    if (!firestore || !user) return;
    const itemRef = doc(firestore, 'users', user.uid, 'actionItems', id);
    deleteDocumentNonBlocking(itemRef);
  };

  const sortedActionItems = actionItems
    ? [...actionItems].sort(
        (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      )
    : [];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Action Tracker</CardTitle>
        <CardDescription>
          All action items from your recent meetings.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Task</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Due</TableHead>
              <TableHead className="w-[50px] text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading && (
              <TableRow>
                <TableCell colSpan={5}>Loading...</TableCell>
              </TableRow>
            )}
            {!isLoading &&
              sortedActionItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">
                    {item.description}
                  </TableCell>
                  <TableCell>{user?.displayName || 'Unassigned'}</TableCell>
                  <TableCell>
                    <Badge
                      className={cn({
                        'bg-green-500/20 text-green-700 hover:bg-green-500/30 dark:bg-green-500/10 dark:text-green-400':
                          item.status === 'Completed',
                        'bg-yellow-500/20 text-yellow-700 hover:bg-yellow-500/30 dark:bg-yellow-500/10 dark:text-yellow-400':
                          item.status === 'In Progress',
                        'bg-blue-500/20 text-blue-700 hover:bg-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400':
                          item.status === 'To Do',
                      })}
                      variant="secondary"
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {isClient
                      ? format(new Date(item.dueDate), 'MMM d')
                      : '...'}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => handleUpdateStatus(item.id, 'Completed')}
                        >
                          Mark as Done
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() =>
                            handleUpdateStatus(item.id, 'In Progress')
                          }
                        >
                          Mark as In Progress
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleUpdateStatus(item.id, 'To Do')}
                        >
                          Mark as To Do
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleDelete(item.id)}
                        >
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
